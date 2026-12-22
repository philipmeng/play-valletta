import {findPath} from './navigation.js'

// Named stages are checkpoints for the map and distance display. Between
// them we sweep the exact same player radius as an ordinary map walk.
const stages=[
  ['National Library',[[488.4,5.62],[488.36,18],[485.03,22.31],[484.81,30.19],[487.46,36.6],[490.02,37.4]]],
  ['Old Theatre Street',[[499,38.54],[509.2,38.55],[513.71,40.45],[513.95,46.75]]],
  ['St George’s Square',[[514.12,37.86],[512.9,2.01],[514.09,-3.78],[525.7,-9.62]]],
  ['Main Guard',[[538,-18.8],[542.16,-23.5],[555.82,-21.98],[555.97,-30.59]]],
  ['Grandmaster’s Palace',[[562.1,-28.81],[569.17,-22.7],[569.06,-5.16]]],
  ['Sette Giugno',[[577.04,-7.03],[579.12,-15.51],[584.21,-16.76]]],
  ['Archbishop Street',[[587.06,-11.65],[591.6,-9.58],[598.08,-7.6],[598.47,-.92]]],
  ['Valletta Food Market',[[600.14,55],[600.94,107.92],[552.26,108.51],[536.4,116.61]]],
  ['Treasury Street',[[527.98,112.92],[513.66,107.83],[514,55.17],[508.85,55.22],[472.35,54.86]]],
  ['Republic Square',[[428.33,54.54],[427.64,1.23],[474.77,-.39],[488.4,5.62]]]
]
// One-way descent. Keep a clear line between opposing shop displays.
// Stop just inside the junction so players can turn into St Dominic Street.
const lowerStages=[
  ['Archbishop Street',[[525.7,-9.62],[539.8,-6.15],[575.4,-2.67],[598.47,-.92]]],
  ['The Cake Box',[[601.37,-1.322]]],
  ['HSBC corner',[[608.28,-1.64]]],
  ['Have A Look 2',[[620.213,-1.7875]]],
  ['Da Pablo',[[625.67,-1.855]]],
  ['La Borsa',[[630.94,-1.92]]],
  ['Ministry for Tourism',[[638.48,-.68]]],
  ['Palazzo Spinola',[[657.44,-1.95]]],
  ['Casa Gaspe',[[662.71,-1.21]]],
  ['Messina Palace',[[678.84,-2.23]]],
  ['Atilem Coffee & Wine',[[690.67,-1.984]]],
  ['St Catherine’s Monastery',[[698.21,-.95]]],
  ['R. Grech Jewellers',[[702.47,-.858]]],
  ['St Catherine’s Church',[[709.92,-.794]]],
  ['Casa Rocca Piccola',[[718.64,-2.93]]],
  ['Toy Museum',[[728.31,-1.092]]],
  ['St Dominic Street',[[742.55,-1.22]]]
]
// From the St Dominic crossing continue between the shop windows, turn
// across Misraħ Sant’Iermu and finish on the visitor bridge at the fort.
const fortStages=[...lowerStages,
  ['The silverwork corner',[[746.6,-2.11]]],
  ['Painted galleries',[[758.84,-2.644]]],
  ['The Silversmith’s Shop',[[771.14,-2.587]]],
  ['St Elmo’s Fire',[[776.79,-2.56]]],
  ['Ġugar',[[785.79,-2.555]]],
  ['White Bridge',[[793.79,-2.552]]],
  ['St Nicholas Street',[[799.99,-2.54]]],
  ['Hollywood',[[805.94,-2.252]]],
  ['Galleries near Noni',[[818.27,-1.727]]],
  ['Noni',[[826.48,-1.353]]],
  ['Ħamrun Bar plaque',[[844.11,-2.519]]],
  ['Hospital Street',[[851.52,-2.85]]],
  ['Former Central Store',[[858.1,-2.996]]],
  ['The crimson gallery',[[896.03,-4.342]]],
  ['North Street',[[907.17,-4.73]]],
  ['Green corner galleries',[[916.24,-4.868]]],
  ['The six-light gallery',[[935.58,-5.411]]],
  ['Valletta FC flags',[[940.24,-5.55]]],
  ['Sqaq Toni Bajada',[[946.63,-5.75]]],
  ['The ochre corner',[[952.1,-6.063]]],
  ['Three pale galleries',[[964.93,-6.79]]],
  ['St Elmo Square',[[977.3,28.85],[992.74,32.97]]],
  ['The outer gate',[[1011,37],[1029,46.6],[1042,41.69]]],
  ['Fort St Elmo',[[1051,41.08],[1064.3,40.226]]]
]
// Pause the descent for a detour past Qadim. Use opposite pavements
// on the outward and return legs. The final lane does not lead through
// the school grounds, so the guide ends looking at the Rosary niche.
const shopStages=[
  ['Hollywood',[[805.94,-4.83],[806.43,-4.735]]],
  ['The white galleries',[[809.46,-4.711]]],
  ['Useful Bazaar',[[813.1,-4.679]]],
  ['PickQuick',[[829.36,-5.61]]],
  ['Ħamrun Bar plaque',[[844.11,-4.489]]],
  ['The corner niche',[[848.97,-3.032]]],
  ['Qadim',[[851.96,-.33],[852.1,5.582]]],
  ['The Vincent',[[852.43,22.01],[852.69,37.62],[851.71,49.859]]],
  ['The green gallery',[[853.738,52.769],[855.327,53.12],[856.104,51.08]]],
  ['Former Central Store',[[855.156,34.311],[854.48,8.2],[854.64,-2.702],[858.1,-2.996]]],
  ['Drying rails at 197',[[870.625,-2.016]]],
  ['The crimson gallery',[[897.12,-2.441]]],
  ['Green corner galleries',[[907.77,-2.278],[915.701,-2.478]]],
  ['The limestone balustrades',[[932.66,-4.67]]],
  ['Valletta FC flags',[[940.315,-3.51]]],
  ['Sqaq Toni Bajada',[[945.674,-2.271],[947.54,-.79]]],
  ['The white balcony',[[947.58,6.349]]],
  ['The teal door',[[947.786,17.27],[947.793,22.87]]],
  ['Madonna of the Rosary',[[947.804,32.76]]]
]
export function shopWalk(colliders){return walk(shopStages,colliders)}
// Add closer views along the longer descent. Keep these collinear with the
// original guide and leave the shorter connector walks at their own pace.
function republicShops(stages){
  return stages.flatMap(s=>{
    if(s[0]==='Ministry for Tourism')return [s,['Sphinx Pastizzeria',[[653.019,-1.654]],[654.96,-5.67,1.595]]]
    if(s[0]==='Casa Gaspe')return [s,['Number 229',[[669.75,-1.655]],[671.292,-5.437,2.646]]]
    if(s[0]==='Ġugar')return [['The oak doorway',[[782.27,-2.557]],[783.524,1.627,3.111]],s,
      ['The green door at 90',[[788.53,-2.554]],[789.218,1.398,1.496]]]
    return [s]
  })
}
export function fortWalk(colliders){return walk(republicShops(fortStages),colliders)}
export function lowerRepublic(colliders){return walk(lowerStages,colliders)}
export function palaceCircuit(colliders){return walk(stages,colliders)}
function walk(stages,colliders){
  const path=[],stops=[]
  for(const [title,points,aim] of stages){
    for(const [x,z] of points){
      const start=path.at(-1)??{x,z,d:0}
      const leg=findPath(start,{x,z},colliders)
      if(!leg)return null
      if(!path.length)path.push(start)
      for(const p of leg.slice(1))path.push({...p,d:start.d+p.d})
    }
    stops.push({title,d:path.at(-1).d,...(aim?{aim}:{})})
  }
  return {path,stops}
}


// Enter from Castille, follow the ridge through the market and turn
// down North Street to meet the long ward at the former hospital.
const merchantsStages=[
  ['Auberge d’Italie',[[149.7,103.4],[154.8,111.7],[188,112],[210.36,111.64]]],
  ['Palazzo Parisio',[[220,111]]],
  ['St James',[[246,110.57],[252,111]]],
  ['The telephone box',[[272,110.78]]],
  ['Castellania',[[300.4,110.02]]],
  ['St John’s Square',[[343.28,109.88],[352.7,110]]],
  ['Russian Cultural Centre',[[404.2,109]]],
  ['St Lucia Street',[[424.32,108.92]]],
  ['The green galleries',[[437,109]]],
  ['Coppini',[[501.2,108]]],
  ['The covered market',[[513.66,107.83],[535.8,108.45]]],
  ['Archbishop Street',[[557.24,108.68],[600.94,107.92]]],
  ['Jesuits’ Church',[[622.56,107]]],
  ['Old University',[[642.47,107]]],
  ['St Dominic’s Basilica',[[683.44,106.77],[745.16,104.81],[757.29,104.86]]],
  ['St Nicholas',[[803.98,103.83],[811.24,103.81]]],
  ['No. 131',[[847.37,103.72]]],
  ['North Street',[[910.94,102.05]]],
  ['Sacra Infermeria',[[921,129],[938.728,153.668],[948,158],[962.36,173.876]]]
]
export function merchantsWalk(colliders){return walk(merchantsStages,colliders)}

// From the top of the steps to St Nicholas. Preserve the slight shifts
// of the lane between junctions and the clearance under the timber link.
const straitStages=[
  ["Ferreria doors",[[118.89,-56.67],[132.232,-56.67]]],
  ["South Street",[[155.4,-57.22],[164.69,-57.05]]],
  ["Trabuxu Wine Bar",[[172.47,-58.08]]],
  ["Ortygia",[[188.7,-57.84],[197.79,-58.59]]],
  ["Melita Street",[[222,-59.28],[235.64,-59.57],[243.1,-59.73]]],
  ["The paired galleries",[[260.48,-60.23],[263.79,-60.31]]],
  ["The carved scrolls",[[291.89,-60.7]]],
  ["The Vintage Collection",[[307.11,-60.47]]],
  ["St John Street",[[342.31,-60.59]]],
  ["Yard 32",[[364.09,-60.38]]],
  ["The court arcade",[[385.63,-60.34]]],
  ["The Little Cucina",[[398.8,-60.34]]],
  ["Palazzo Preca",[[426.09,-60.99],[437.04,-60.17]]],
  ["The timber bridge",[[470.06,-60.18],[478.2,-60.42]]],
  ["Old Theatre Street",[[492.72,-60.83],[511.59,-61.27]]],
  ["Tico-Tico",[[533.51,-61.34]]],
  ["The Splendid",[[570.2,-61.46],[592.69,-61.66]]],
  ["The glass lanterns",[[598.32,-61.61],[626.52,-61.61]]],
  ["The Gut",[[659,-61.6],[678.2,-61.6],[706.12,-62.51]]],
  ["St Dominic crossing",[[740.7,-63.38]]],
  ["Borg Bakery",[[766.61,-63.702],[784.21,-64.48],[792.87,-63.92]]]
]
export function straitWalk(colliders){return walk(straitStages,colliders)}

// A loop from the silver shop to the basilica and back. Approach number
// 121 from the direction of the May 2025 photograph, on the clear side
// of the parked cars. The same street remains open for free walking.
const nicholasStages=[
  ['St Dominic Street',[[742.75,-3.811],[743.08,4.6]],[746.705,9.204,4.337]],
  ['Black Friars Museum',[[743.4,31]],[746.60,37.12,3.289]],
  ['St Dominic’s side chapels',[[744,55],[744.446,74.177]],[747.562,79.09,8.87]],
  ['The Oyster Grotto',[[744.86,92],[745.52,96.33]]],
  ['St Dominic’s shrine',[[745.16,104.81],[746.093,107.79]]],
  ['St Dominic’s Basilica',[[757.29,104.86]]],
  ['Jeff’s Pastizzeria',[[796.3,104.18]],[798.258,100.97,2.481]],
  ['St Nicholas Church',[[803.98,103.83]],[809.08,109.385,7.701]],
  ['The turquoise arch',[[803.73,79.83],[803.724,70.353]],[799.534,67.754,2.673]],
  ['Twin iron balconies',[[803.716,59.672]],[799.764,55.59,3.855]],
  ['121 St Nicholas Street',[[803.71,51.114]],[804.676,46.517,2.538]],
  ['Timber galleries',[[802.39,32.686],[802.02,24.885]]],
  ['Republic Street',[[800.69,6.035],[799.99,-2.54]]],
  ['White Bridge',[[793.79,-2.552]]],
  ['Ġugar',[[785.79,-2.555]]],
  ['St Elmo’s Fire',[[776.79,-2.56]]],
  ['The Silversmith’s Shop',[[771.14,-2.587]]],
  ['Painted galleries',[[758.84,-2.644]]],
  ['Ardnael Filigree',[[747,-2.18],[742.75,-3.811]]]
]
export function nicholasLoop(colliders){return walk(nicholasStages,colliders)}

// Turn out of St George’s Square into Old Theatre Street. Follow the
// shift at Old Bakery, then take West Street to the cathedral portico.
const theatreStages=[
  ['Casino Maltese',[[525.7,-9.62],[512.17,-23.32],[511.643,-28]]],
  ['STR·EAT',[[511.11,-39],[510.95,-45.1]]],
  ['Strait Street crossing',[[511,-56],[511.13,-61.18]]],
  ['Taproom',[[511.29,-70.07],[511.2,-80.57]]],
  ['Pastaus',[[511.31,-91.18]]],
  ['Old Bakery Street',[[511.23,-103.11],[510.38,-108.5]]],
  ['Ta’ Lonza',[[510.32,-115],[510.27,-121.28]]],
  ['Teatru Manoel',[[510.06,-133.4]]],
  ['Morels',[[509.85,-142.08]]],
  ['Zero Sei',[[509.45,-153.96]]],
  ['St Elias',[[509.335,-168],[508.32,-171.06]]],
  ['Risette',[[508.11,-174.73],[508.02,-186]]],
  ['Carmelite oratory',[[508.23,-200],[508.1,-210.1]]],
  ['West Street',[[508.21,-222.34],[509.51,-225.45],[526.46,-225.52]]],
  ['St Paul’s Pro-Cathedral',[[546,-225.66],[570,-225.5],[578.45,-241.18]]]
]
export function theatreWalk(colliders){return walk(theatreStages,colliders)}

// Follow the first half of lower Republic, turn just before Messina and
// visit both sides of Old Bakery before reaching the head of Old Mint.
const christopherStages=[
  ...lowerStages.slice(0,9),
  ['St Christopher Street',[[677.281,-1.658],[680.026,-4.298],[679.977,-12.889]],[678,-23,4.46]],
  ['The Barrister Hotel',[[679.124,-30.247],[679.464,-42.305],[679.068,-46.882]],[675.18,-48.97,4.25]],
  ['Mysterium Fidei',[[678.642,-53.34]],[682.6,-53.46,2.56]],
  ['Strait Street crossing',[[678.22,-61.56]],[681.48,-67.67,3.46]],
  ['N Japanese Bistrot',[[678.024,-69.782]],[681.22,-69.81,2.14]],
  ['Paul’s Store',[[678.219,-81.354],[677.423,-92.513]],[681.623,-93.48,2.59]],
  ['Old Bakery Street',[[677.776,-104.619],[678.5,-110.45]],[686.17,-114.97,4.7]],
  ['Palais Le Brun',[[682.616,-109.586],[694.44,-109.233],[698.823,-110.342]],[698.827,-114.899,3.783]],
  ['Di Carafa',[[698.432,-112.321],[695.26,-112.913],[670.226,-111.939]],[667.18,-115.199,2.843]],
  ['Palazzo Carafa',[[659.647,-111.128]],[659.616,-114.625,4.393]],
  ['The teal gallery',[[659.69,-109.099],[664.907,-108.854],[675.27,-110.444],[677.52,-114.113],[677.223,-130.76]],[673.15,-130.784,6.587]],
  ['Bull Street steps',[[677.651,-143.124],[678.584,-162.919]],[689.324,-162.597,2.819]],
  ['The Old Mint fountain',[[678.59,-171.87]],[681.392,-171.45,2.67]],
  ['Old Mint Street',[[675.25,-172.27],[671.05,-173.51]],[657.233,-170.02,4.02]],
  ['Archbishop Street',[[644.826,-172.22],[608.926,-171.199],[601.3,-171.14]],[602.08,-186.74,6.235]],
  ['Archbishop’s Palace',[[598.344,-173.224],[598.19,-177.5]],[601.541,-187.29,6.94]]
]
export function christopherWalk(colliders){return walk(christopherStages,colliders)}

// Cross Republic opposite Messina. Step into Merchants for a view back
// at the Rosselli door, then thread the gap between the entrance leaves
// of the garden. There are no barriers across the optional side streets.
const harbourStages=[
  ...lowerStages.slice(0,10),
  ['The painted galleries',[[680.13,3.23],[680.62,14.42],[681.13,27.27]],[677.27,32.8,7.9]],
  ['Palazzo Marina',[[680.85,37.97]],[684.17,36.01,5.72]],
  ['St Frederick Street',[[681.36,49.22],[681.42,54.37]],[685.27,60.74,4.34]],
  ['St Christopher Street',[[681.64,67.03],[681.93,79.92]],[685.69,79.95,4.273]],
  ['Rosselli',[[682.14,95.331],[682.87,105.89],[674.03,107.23],[666.17,108.01]],[666.17,101.44,3.47]],
  ['St Francis Xavier',[[673.178,106.66],[681.891,106.87]],[680.56,112.49,4.391]],
  ['The yellow gallery',[[683.15,109.17]],[686.32,114.66,11.125]],
  ['Old University',[[683.66,116.97],[683.628,133.964]],[680.65,138.12,4.936]],
  ['St Paul Street',[[683.86,151.69],[684.116,165.94]],[680.73,164.31,4.093]],
  ['City Bazaar',[[685.37,172.67],[685.16,193.27],[684.49,198.107]],[689.82,197.93,2.53]],
  ['Shelley House',[[684.672,207.59]],[690.142,207.864,5.162]],
  ['St Roque',[[685.447,215.402],[685.751,218.86]],[682.12,215.79,4.428]],
  ['St Ursula Street',[[686.122,222.91]],[686.4,232.12,2.686]],
  ['The old prison site',[[686.211,239.978]],[691.287,243.897,6.819]],
  ['Il-Ħorża',[[685.887,251.62],[685.4,257.42]],[681.792,257.238,2.274]],
  ['East Street',[[685.724,261.06],[685.109,268.42],[684.77,276.922],[684.55,279.64]],[686.76,286.1,1.816]],
  ['St Paul Shipwrecked',[[686.76,286.1],[687.235,296.877],[687.44,302.37]],[682.92,297.32,4.325]],
  ['Lower Barrakka gate',[[695.15,300.1],[698.88,304.74],[699.12,314.07]],[706.66,322.73,3.14]],
  ['Lower Barrakka Gardens',[[704.01,320.1],[706.092,326.344],[705.55,330.9]],[718.98,335.44,2.982]]
]
export function harbourWalk(colliders){return walk(harbourStages,colliders)}

// The two walks share the old city crossing but take opposite sides of
// the block. Keep physical exits from the route between every pair of stops.
const postalLeg=[
  lowerStages[0],
  ['The Cake Box',[[599.519,3.941],[599.573,8.243]],[602.16,6.719,2.615]],
  ['The palace wall',[[599.776,21.268],[599.71,34.116]],[596.87,41.117,5.694]],
  ['St Frederick Street',[[600.268,49.81]],[607.697,51.488,5.149]],
  ['Our Lady of Damascus',[[600.601,58.23]],[606.65,58.23,4.881]],
  ['Angelica',[[600.676,68.563],[600.548,73.174]],[603.87,74.356,3.03]],
  ['Malta Postal Museum',[[600.426,77.919]],[603.787,78.041,3.754]],
  ['The Pub',[[600.281,81.982]],[603.885,81.39,2.477]],
  ['Merchants Street',[[600.369,92.363],[601.329,104.616]],[604.9,112.482,5.084]],
  ['St Francis Borgia',[[601.536,108.41]],[604.41,112.392,4.547]],
  ['The oratories',[[601.708,128.157],[601.698,145.281]],[605.147,150.479,3.855]],
  ['St Aloysius',[[601.922,159.643],[601.943,167.491]],[605.481,164.212,3.814]]
]
const campusCrossing=[
  ['Number 230',[[607.73,167.361]],[610.861,170.134,4.842]],
  ['Palazzo Ignazio',[[618.739,167.158],[626.133,165.877]],[626.622,169.67,4.26]],
  ['Palazzino Sapienti',[[633.118,165.417],[640.284,165.897]],[638.348,169.477,4.371]],
  ['The Doric gate',[[646.045,167.812]],[646.119,164.094,3.762]],
  ['The blue galleries',[[652.283,165.723]],[653.7,168.945,6.108]],
  ['Notarial Registers Archive',[[663.019,165.868],[667.631,165.514]],[666.93,168.663,4.056]],
  ['St Stanislaus Kostka',[[677.143,166.53],[684.053,165.904]],[680.735,164.313,3.846]]
]
const ursulaLink=[
  ['The church of St Roque',[[677.68,218.712],[666.337,219.784],[660.51,221.127]],[660.613,215.832,4.12]],
  ['The ochre gallery',[[652.531,218.737],[647.302,218.365]],[649.96,222.621,5.213]],
  ['Palazzo Consiglia',[[639.01,222.29]],[641.96,216.341,3.49]],
  ['St Ursula Street',[[623.699,220.688],[611.2,221.719]],[604.62,217.511,5.24]],
  ['St Michael',[[601.152,220.354]],[604.165,217.124,4.037]],
  ['St Ursula’s Church',[[591.813,219.482]],[591.792,224.197,4.362]]
]
const lionStages=[
  ...postalLeg,...campusCrossing,...harbourStages.slice(19,22),...ursulaLink,
  ['The convent steps',[[600.287,220.794],[601.336,224.716],[601.053,235.352]],[598.498,232.117,3.129]],
  ['Archbishop Street galleries',[[601.616,242.361],[601.842,249.926]],[605.843,251.263,5.684]],
  ['East Street',[[601.893,260.568],[601.739,270.982]],[607.812,275.196,5.769]],
  ['Vilhena’s lion',[[601.841,277.63],[602.211,281.666]],[607.812,275.196,5.89]]
]
const archbishopStages=[
  ...harbourStages.slice(0,22),...ursulaLink,
  ['The corner of Archbishop Street',[[598.892,220.833],[601.694,219.767]],[604.226,213.454,4.42]],
  ['Uptown Mini Market',[[601.894,207.498],[601.786,193.725],[602.048,187.739]],[598.706,186.76,2.576]],
  ['St Paul Street',[[601.827,175.201],[601.377,167.357]],[605.481,164.212,3.749]],
  ['The oratories',[[601.348,152.421],[601.54,130.982]],[604.781,127.283,4.263]],
  ['Merchants Street',[[601.403,116.218],[600.941,107.92]],[598.95,115.849,2.587]],
  ['The Pub',[[601.071,97.54],[600.561,83.317]],[603.884,81.391,2.476]],
  ['Malta Postal Museum',[[600.251,78.019]],[603.804,78.016,3.824]],
  ['St Frederick Street',[[600.338,67.01],[600.14,55]],[599.84,42.84,4.162]],
  ['Archbishop Street',[[599.899,32.498],[598.773,12.693],[598.47,-.92]],[599.109,-10.63,5.825]],
  ['St George’s Square',[[575.4,-2.67],[539.8,-6.15],[525.7,-9.62]],[518.342,-3.558,3.88]]
]
export function vilhenaWalk(colliders){return walk(lionStages,colliders)}
export function archbishopLoop(colliders){return walk(archbishopStages,colliders)}

// Leave Republic Street at the palace and descend on the harbour side
// of the ridge. Both sides of the garden stay accessible to free walkers.
const northernLeg=[
  lowerStages[0],
  ['The Splendid',[[598.74,-15.832],[599.09,-39.21],[598.27,-56.21]],[595.18,-54.409,5.254]],
  ['Strait Street crossing',[[598.06,-61.01]]],
  ['Aaron’s Kitchen',[[598.259,-67.71]],[601.684,-67.17,2.322]],
  ['The three fanlights',[[598.465,-72.262]],[595.008,-71.915,3.013]],
  ['The canopied shrine',[[598.56,-75.419]],[601.656,-75.431,3.341]],
  ['Demajo House',[[598.704,-81.244]],[602.007,-81.727,3.219]],
  ['The Canadian consulate',[[599.044,-87.741]],[601.33,-81.701,6.183]],
  ['The blue corner',[[599.36,-98.87],[599.47,-104.633]],[602.673,-104.58,2.527]],
  ['Old Bakery Street',[[599.89,-109.58]],[605.481,-106.983,3.192]]
]
const northStages=[
  ...northernLeg,
  ['The Old Bakery oriel',[[598.14,-114.37]],[601.866,-120.728,6.237]],
  ['Galleries towards Old Mint Street',[[599.462,-127.169],[599.694,-139.878]],[602.74,-140.602,4.32]],
  ['Old Mint Street',[[600.292,-153.358],[600.51,-167.751],[599.76,-171]],[598.57,-179.32,4.415]],
  ['Archbishop’s Palace',[[598.19,-177.5]],[602.28,-188.651,6.842]],
  ['The palace steps',[[598.636,-190.13],[600.403,-202.195]],[602.639,-198.939,3.438]],
  ['West Street',[[600.955,-214.35],[600.961,-223.853]],[609.154,-228.272,4.585]],
  ['Independence Square',[[596.64,-228.407],[588.864,-233.534]],[580.997,-241.063,5.374]],
  ['Dun Mikiel Xerri and his companions',[[585.365,-234.542]],[587.359,-245.361,4.05]],
  ['St Paul’s Pro-Cathedral',[[580.077,-236.074],[578.45,-241.18]],[567.437,-245.64,7.178]],
  ['The raised terrace',[[578.161,-249.741],[580.953,-253.68]],[586.467,-260.941,5.53]],
  ['Auberge d’Aragon',[[588.668,-254.612],[594.124,-253.469],[596.19,-247.685]],[600.756,-248.08,3.041]],
  ['The pillar box',[[597.923,-250.204],[598.73,-254.164]],[595.81,-253.87,1.066]],
  ['The harbour steps',[[598.582,-259.672],[597.837,-275.771]],[597.391,-288.629,.012]],
  ['Marsamxett Road',[[597.143,-291.218],[596.54,-304.11]],[596.835,-315.402,1.219]],
  ['Marsamxett',[[598.91,-314.38]],[599.667,-318.113,1.319]]
]
const bakeryStages=[
  ...theatreStages.slice(0,6),
  ['St Albert the Great',[[521.351,-109.276],[532.801,-111.876]],[533.256,-106.296,3.673]],
  ['Casa Scappi',[[540.167,-109.744],[546.89,-106.748]],[549.172,-111.979,3.669]],
  ['The old post office',[[551.038,-106.324],[555.379,-109.58]],[555.418,-112.291,2.328]],
  ['Casa Bustro',[[561.177,-107.089],[566.605,-109.233]],[566.632,-112.03,3.44]],
  ['The long gallery',[[578.021,-108.285],[588.82,-107.61]],[584.888,-112.087,7.387]],
  ['The Old Bakery corner',[[595.828,-109.172],[599.89,-109.58]],[603.462,-106.9,4.458]],
  ['Number 141',[[605.813,-110.188],[611.145,-110.692]],[614.919,-106.957,5.853]],
  ['Drunken Dumpling',[[605.57,-109.8],[599.389,-109.381]],[603.388,-106.997,2.571]],
  ['Archbishop Street',[[599.799,-102.46],[599.22,-91.478]],[602.229,-86.439,4.122]],
  ['Demajo House',[[598.639,-81.735]],[602.033,-81.755,2.561]],
  ['The three fanlights',[[598.583,-72.099]],[595.178,-71.892,2.948]],
  ['Aaron’s Kitchen',[[598.346,-67.407]],[601.528,-67.211,2.638]],
  ['Strait Street',[[598.06,-61.01],[599.083,-40.61]],[595.283,-39.949,5.819]],
  ...archbishopStages.slice(-2)
]
export function marsamxettWalk(colliders){return walk(northStages,colliders)}
export function bakeryLoop(colliders){return walk(bakeryStages,colliders)}

// Reach the school by way of the view through Eagle Street, then climb
// St Dominic to Republic. Both routes share the same traversable treads.
const eagleStages=[
  ...christopherStages.slice(0,17),
  ['Ivory galleries',[[701.936,-111.68]],[701.622,-107.58,6.969]],
  ['The Eagle Street arch',[[706.223,-110.663],[710.169,-111.736]],[710.288,-115.537,5.127]],
  ['The planted landing',[[710.162,-121.312],[709.546,-137.892],[709.922,-144.513]],[712.741,-148.626,2.889]],
  ['Valletta Design Cluster',[[710.274,-153.649],[710.292,-159.516]],[710.357,-165.086,3.836]],
  ['Bull Street',[[711.62,-162.288],[729.866,-162.658],[739.913,-162.492]],[746.084,-160.518,3.151]],
  ['St Dominic Steps',[[740.513,-154.341],[740.457,-136.512]],[740.45,-124.672,1.601]],
  ['The pillar box at L267',[[740.428,-119.767],[740.744,-114.937]],[742.48,-117.37,1.251]],
  ['Malta School of Art',[[735.653,-110.451],[725.769,-109.234]],[725.772,-115.727,7.945]],
  ['The paired galleries',[[732.617,-112.819]],[734.805,-108.125,5.846]],
  ['The brown gallery',[[740.623,-110.899]],[749.202,-107.234,6.753]],
  ['Strait Street',[[739.948,-104.226],[740.522,-84.01],[740.7,-63.38]],[739.203,-51.043,4.347]],
  ['The oval fanlight',[[743.463,-51.239]],[739.023,-53.419,4.126]],
  ['Our Lady of the Grotto',[[742.064,-36.611],[740.642,-28.122]],[745.473,-25.298,2.001]],
  ['Toy Museum',[[742.557,-8.741],[742.501,-3.47],[737.087,-1.784],[727.16,-.549]],[731.78,-5.473,2.86]]
]
// A shorter circuit from Republic. The guide keeps to one side of the
// pots on the steps and takes the narrow landing beside number three.
const annaStages=[
  ['The red and blue galleries',[[742.75,-3.811],[742.581,-6.299]],[745.521,-12.836,4.991]],
  ['The green lantern',[[742.711,-17.711],[741.516,-24.143]],[745.358,-27.857,4.896]],
  ['St Dominic Street',[[740.85,-43.55]],[739.15,-51.38,4.664]],
  ['Strait Street crossing',[[740.7,-63.38],[740.182,-76.439]],[737.17,-83.479,3.655]],
  ['Old Bakery Street',[[740.26,-105.729],[740.59,-114.13]],[741.23,-128.807,1.527]],
  ['St Dominic Steps',[[740.46,-122.114],[740.416,-141.625],[740.592,-155.114]],[742.273,-164.925,3.758]],
  ['Bull Street',[[741.408,-162.294],[752.089,-162.406]],[756.868,-159.994,3.667]],
  ['St Anne Steps',[[758.523,-162.039],[758.849,-149.332],[759.307,-136.833]],[760.138,-124.015,1.358]],
  ['The lower corner',[[759.909,-119.012],[760.113,-112.371]],[766.516,-106.525,1.318]],
  ['Sally Port Pizzeria',[[772.115,-113.423],[777.853,-118.73],[777.611,-125.655]],[771.649,-124.865,2.46]],
  ['GiGi’s',[[778.031,-118.74],[780.04,-111.867],[784.121,-101.199]],[780.502,-99.795,2.067]],
  ['St Anne Street',[[780.926,-109.802],[775.597,-111.152],[761.386,-110.435],[764.165,-96.306],[766.86,-86.9]],[770.977,-68.329,2.882]],
  ['Borg Bakery',[[772.018,-63.719]],[779.666,-61.928,2.617]],
  ['The stair landing',[[776.747,-43.137],[779.844,-43.025],[786.733,-43.162],[789.036,-42.833]],[789.316,-41.467,1.572]],
  ['St Joseph Street',[[793.088,-43.211],[798.34,-45.25]],[795.547,-42.52,2.777]],
  ['St Nicholas Street',[[798.58,-43.231],[799.117,-24.352],[799.971,-2.525]],[792.926,-6.463,5.362]],
  ['The Silversmith’s Shop',[[788.84,-2.114],[776.11,-1.417],[771.037,-2.288]],[771.214,-6.566,2.792]],
  ['Palazzo de La Salle',[[762.252,-.851]],[762.27,-6.597,3.361]],
  ['Ardnael Filigree',[[752.793,-1.467],[742.75,-3.811]],[747.042,4.713,3.014]]
]
export function eagleWalk(colliders){return walk(eagleStages,colliders)}
export function annaLoop(colliders){return walk(annaStages,colliders)}

// 699411791 is a stair street. Keep the guide under the centreline
// lamps and turn at Melita. The street continues beyond both ends.
const ursulaStages=[
  ['Grand Harbour Hotel',[[352.931,225.21],[347.648,225.375],[343.75,225.423]],[338.21,228.53,5.87]],
  ['St Ursula steps',[[328.613,225.934],[308.813,226.224],[297.43,226.589]],[281.65,226.93,3.385]],
  ['The blue galleries',[[286.331,226.397],[280.905,226.11]],[278.268,228.84,5.07]],
  ['The bowed green gallery',[[275.813,225.89],[269.782,226.866]],[273.91,228.83,5.757]],
  ['Casa Asti',[[262.873,228.177],[257.152,228.62]],[256.7,224.87,2.333]],
  ['The arched brasserie',[[253.04,228.655],[249.13,228.31]],[252.07,224.95,2.719]],
  ['Melita Street',[[244.927,227.742],[244.571,238.671],[244.398,249.312]],[244.15,256.35,1.17]],
  ['The turn towards the harbour',[[244.15,256.35],[250.658,255.042],[260.53,253.4]],[265.211,256.779,4.554]],
  ['The stepped roofline',[[267.042,252.447],[274.555,251.543]],[278.634,254.76,6.67]],
  ['Battery Street',[[282.14,250.148],[284.02,249.85]],[278.042,254.31,4.009]]
]
export function ursulaWalk(colliders){return walk(ursulaStages,colliders)}

// From St George's Square take the long route past the shops. Turn at the
// niche on Old Hospital Street, then return by the two rows of St Ursula.
const lucyStages=[
  ...fortStages.slice(0,18),
  ['The red door at 79',[[750.736,-2.291]],[752.417,2.22,3.334]],
  fortStages[18],
  ['Galleries near 83',[[765.79,-2.611]],[767.325,1.485,5.369]],
  ...fortStages.slice(19,24),
  ...shopStages.slice(0,3),
  ['The carved mask at 98',[[823.56,-4.8]],[823.61,.604,4.244]],
  shopStages[3],
  ['The iron balcony at 101',[[835.2,-5.7]],[835.2,.124,7.65]],
  ['Opposite number 101',[[840.67,-1.43]],[844.15,-6.69,5.609]],
  ...shopStages.slice(4,8),
  ['Hospital Street',[[853.826,61.726],[854.066,85.898],[854.12,102.2]]],
  ['No. 131',[[847.37,103.72]]],
  ['St Nicholas',[[811.24,103.81],[803.98,103.83]]],
  ['St Dominic’s Basilica',[[757.29,104.86],[745.16,104.81]]],
  ['St Christopher Street',[[707.464,105.673],[683.44,106.77]]],
  ...harbourStages.slice(16,22),...ursulaLink,
  ['Ursulino',[[582.457,221.362],[571.175,223.022]],[572.91,218.74,2.434]],
  ['The burgundy galleries',[[555.238,221.631],[542.204,222.977]],[545.16,218.713,5.944]],
  ['The curved corner',[[528.611,221.266],[522.738,220.855]],[525.35,225.429,5.383]],
  ['Old Theatre Street',[[516.63,221.71],[509.47,221.97]]],
  ['The cream galleries',[[496.294,220.8]],[495.853,224.811,5.567]],
  ['The bowed balcony at 56',[[482.358,221.966],[475.45,223.792]],[477.84,219.6,5.34]],
  ['The loggias',[[457.276,222.315],[444.556,222.454]],[441.37,226,5.373]],
  ['St Lucia steps',[[433.707,222.533],[428.55,222.66]],[428.409,210,3.014]],
  ['Towards East Street',[[428.433,226.89],[428.636,234.47],[428.734,239.94]],[428.917,251.767,5.087]],
  ['St Lucy’s Church',[[428.31,242.31]],[428.975,254.36,9.522]]
]
// Separate, shorter walk up to St Paul. The handrail, terrace and
// pizzeria leave an independent, reversible pedestrian line.
const johnStages=[
  ['St John Street',[[344.165,173.639],[344.036,177.875]],[344.79,189.75,3.59]],
  ['Café Society',[[344.64,185.65]],[341.976,183.516,2.622]],
  ['The gallery row',[[344.748,192.453],[345.046,197.84]],[347.34,195.143,6.88]],
  ['The Franciscan church',[[345.18,204.279],[344.027,209.982]],[347.869,213.694,6.162]],
  ['St Ursula landing',[[345.538,218.963],[345.977,222.41],[347.88,225.6]],[349.195,221.83,4.113]],
  ['The thirteen steps',[[352.931,225.21]],[355.004,224.78,1.648]],
  ['Luciano Al Porto',[[354.737,224.213]],[359.335,227.231,6.288]],
  ['Ta’ Ġieżu',[[363.241,225.482]],[359.324,221.793,7.212]],
  ['The convent',[[382.976,224.108],[397.543,224.838],[402.441,225.501]],[403.583,221.557,5.162]],
  ['St Lucia Street',[[416.124,223.554],[428.55,222.66]],[428.54,211.933,2.855]],
  ['The flags',[[428.628,209.995],[428.79,192.3]],[427.687,186.172,4.188]],
  ['San Paolo Naufrago',[[428.52,180.1]],[424.387,177.464,2.641]],
  ['St Paul Street',[[428.31,173.1],[428.855,170.817]],[427.14,165.28,3.594]]
]
export function lucyWalk(colliders){return walk(lucyStages,colliders)}
export function johnWalk(colliders){return walk(johnStages,colliders)}

// Keep the original Republic Street line through St Dominic. Pause
// opposite the stacked boxes, then turn into the narrow upper stair.
// On the dogleg the player must pass *between* the two parallel walls.
const toSteps=fortStages.slice(0,fortStages.findIndex(s=>s[0]==='Sqaq Toni Bajada'))
const fossaStages=toSteps.flatMap(s=>{
  if(s[0]==='The silverwork corner')return [['The paired galleries',s[1],[749.33,-6.54,6.98]]]
  if(s[0]==='Painted galleries')return [['Palazzo de La Salle',s[1],[762.21,-6.509,3.51]]]
  if(s[0]==='White Bridge')return [['The covered loggia',[[790.91,-2.496]],[793.442,-6.74,8.178]],s]
  if(s[0]==='Former Central Store')return [s,['The two grey boxes',[[882.485,-3.25]],[884.967,-7.851,5.52]]]
  return [s]
})
fossaStages.push(
  ['Triq it-Turġien',[[945.83,-5.849],[945.88,-10.863]],[946,-22,.842]],
  ['The dogleg',[[946.157,-25.13],[946.14,-30.93],[943.84,-31.443],[941.319,-31.983]]],
  ['Stone balconies',[[941.005,-40.503]],[941.21,-54.795,6.89]],
  ['St Joseph Street',[[940.791,-51.581],[923.556,-50.679]]],
  ['Foot of North Street',[[909.314,-49.742],[908.783,-45.339]],[908.1,-26.8,2.859]],
  ['The green rooms',[[907.823,-25.659]],[911.035,-20.976,5.949]],
  ['Republic Street crossing',[[906.999,-13.821],[907.17,-4.73]]],
  ['Ochre and grey galleries',[[906.434,4.936]],[903.698,8.56,6.713]],
  ['Valletta Primary School',[[907.018,27.123],[908.881,41.594]],[919.674,42.86,3.101]],
  ['North Street houses',[[909.587,59.21],[910.393,82.741]],[906.042,87.323,5.612]],
  ['St Mary Magdalene',[[910.801,100.634],[914.592,106.639],[919.45,109.56]],[919.984,99.81,6.183]]
)
const curtainStages=[
  ['North Street',[[907.8,-4.2],[907.15,-9.641]],[908.383,-27.468,1.29]],
  ['The green rooms',[[906.244,-13.321]],[911.38,-16.052,5.69]],
  ['St Joseph Street',[[907.652,-28.051],[908.929,-43.131],[909.48,-49.89]]],
  ['Fountain Street',[[909.954,-61.34],[910.035,-75.107]]],
  ['The four bridges',[[902.665,-74.956],[889.198,-74.34]],[881.41,-70.833,9.567]],
  ['Timber balconies',[[874.17,-73.585]],[867.06,-69.368,8.64]],
  ['Old Hospital Street',[[852.417,-72.174],[852.628,-59.027]]],
  ['The niche of St Joseph',[[852.41,-49.64]],[848.781,-45.82,3.751]],
  ['The stepped roofline',[[852.389,-30.797]],[856.079,-23.659,6.268]],
  ['Former Central Store',[[852.069,-12.193],[852.01,-3.564],[858.1,-2.996]]],
  ['The two grey boxes',[[880.875,-3.877]],[884.967,-7.851,5.872]],
  ['North Street crossing',[[896.03,-4.342],[907.8,-4.2]],[911.48,-8.708,5.719]]
]
export function fossaWalk(colliders){return walk(fossaStages,colliders)}
export function curtainLoop(colliders){return walk(curtainStages,colliders)}

// Both walks use the same unbroken pedestrian line past the Qadim
// pole and up the outside of the kerb. Split at the yellow shutter.
const oldHospitalStages=[
  ['The corner niche',[[849.044,-4.127],[851.52,-2.85]],[856.37,.18,5.07]],
  ['Qadim',[[852.1,5.582]],[848.49,4.07,2.092]],
  ['The propped sash',[[852.43,22.01],[852.97,29.543]],[857.337,19.874,7.16]],
  ['The Vincent',[[852.69,37.62],[851.71,49.859]],[858.26,50.08,5.219]],
  ['The green fanlight',[[853.545,53.02],[855.36,52.23]],[850.77,50.15,2.514]],
  ['Timber rooms',[[855.73,64.527],[855.986,78.817]],[852.54,79.34,6.349]],
  ['The red shutter',[[856.314,90.37],[856.515,96.142]],[853.11,98.344,1.837]]
]
const evansStages=[
  ...fossaStages.slice(0,fossaStages.findIndex(s=>s[0]==='Hospital Street')),
  ...oldHospitalStages,
  ['Number 131',[[856.277,102.197]],[850.441,99.804,3.052]],
  ['The arched windows',[[862.7,102.834],[876.82,103.868]],[883.027,100.246,3.819]],
  ['The open balconies',[[889.78,101.846]],[885.28,105.052,5.021]],
  ['North Street',[[901.242,102.741],[910.801,100.634]]],
  ['St Mary Magdalene',[[914.592,106.639],[919.45,109.56]],[919.984,99.81,6.183]],
  ['The school terrace',[[919.432,102.947],[935.986,103.97]],[941.51,97.824,4.409]],
  ['The stair tower',[[948.287,103.638]],[954.348,97.783,5.137]],
  ['The recessed wings',[[966.216,100.284],[990.126,101.729]],[981.431,107.497,6.21]],
  ['The east return',[[1000.91,103.722],[1002.852,120.508]],[998.218,122.181,2.774]],
  ['The iron fence',[[1002.005,130.562],[984.83,149.223],[975.522,156.453]]],
  ['The carriage shelter',[[965.378,162.447]],[965.021,155.173,3.503]],
  ['Evans Building',[[954.04,162.724]],[957.34,129.08,9.83]]
]
const francisStages=[
  ['Ħamrun Bar plaque',[[846.01,-5.56],[847.497,-4.973]],[845.954,1.221,2.631]],
  ...oldHospitalStages,
  ['Camarata',[[855.201,102.679],[854.32,113.36]],[850.002,113.7,3.277]],
  ['The low service wall',[[854.092,125.189],[854.46,137.612]],[860.232,143.121,2.76]],
  ['The green door',[[854.293,151.751],[854.79,161.009]],[859.686,164.79,1.72]],
  ['St Paul Street',[[851.604,163.105],[835.649,163.274]],[828.53,159.418,5.795]],
  ['Number 151',[[823.276,163.642]],[815.753,159.76,4.221]],
  ['St Francis of Paola',[[811.216,164.16],[804.82,164.39]],[809.184,159.94,4.519]]
]
export function evansWalk(colliders){return walk(evansStages,colliders)}
export function francisWalk(colliders){return walk(francisStages,colliders)}

// Walk the full descent from the palace to the St Nicholas turning.
// The last stage of the short circuit comes back to the exact start.
// Share the same points past the bar and the gallery above number 146.
const nicholasBend=[
  ['Breakwater Bar',[[802.781,105.243]],[797.338,109.06,4.249]],
  ['St Nicholas',[[804.003,108.755]],[808.656,113.768,7.705]],
  ['The church wall',[[804.275,126.761],[804.872,144.332]],[801.241,147.953,6.297]],
  ['St Francis of Paola',[[805.214,156.325],[804.82,164.39]],[809.184,159.94,4.519]]
]
const uphillPaul=[
  ['The two fanlights',[[800.201,165.578]],[796.429,160.075,2.712]],
  ['MyConvenience',[[796.627,164.459]],[794.111,168.307,2.73]],
  ['The five-light gallery',[[788.334,164.775]],[784.366,160.86,8.046]],
  ['The grey pair',[[778.437,164.772]],[774.53,160.786,5.343]],
  ['Number 135',[[763.814,164.512]],[759.942,161.135,5.829]],
  ['Duminku',[[753.312,164.327],[746.136,164.375]],[749.93,162.06,2.8]]
]
const paulStages=[
  ...republicShops(fossaStages.slice(0,fossaStages.findIndex(s=>s[0]==='Hollywood'))),
  ['Hollywood',[[800.69,6.035]],[805.559,1.453,3.237]],
  ['Timber galleries',[[802.02,24.885],[802.39,32.686]]],
  ['121 St Nicholas Street',[[803.408,43.118]],[804.662,46.52,2.424]],
  ['Uphill to Merchants Street',[[803.71,51.114]],[801.264,62.179,2.266]],
  ['Twin iron balconies',[[803.715,58.838]],[799.862,60.49,3.914]],
  ['The turquoise arch',[[803.721,65.362]],[799.534,67.754,2.673]],
  ['Merchants Street',[[803.73,79.83],[803.98,103.83]],[798.258,100.97,3.009]],
  ...nicholasBend,...uphillPaul,
  ['Number 131',[[739.394,165.352]],[735.764,162.01,4.162]],
  ['The high round window',[[725.624,165.437]],[721.954,162.179,4.175]],
  ['Number 121',[[713.066,165.758]],[709.388,162.219,4.21]],
  ['The door at 117',[[698.741,165.611]],[694.744,162.443,3.361]],
  ['St Stanislaus Kostka',[[689.571,165.713],[685.261,168.195]],[681.228,164.626,3.86]]
]
const bakeryBlock=[
  ['St Dominic’s Basilica',[[749.7,107.25],[756.429,105.375]],[759.271,101.277,6.511]],
  ['The pale rooms',[[768.56,105.627]],[770.138,109.107,6.976]],
  ['Paired timber galleries',[[780.728,105.916]],[780.283,109.408,6.365]],
  ['The bowed grilles',[[790.873,105.118]],[793.979,109.15,4.369]],
  ...nicholasBend,...uphillPaul,
  ['Ta’ Nenu',[[745.871,153.785],[745.905,137.355]],[749.118,137.24,2.078]],
  ['The arched entrance',[[745.721,123.551],[745.587,114.474]],[749.011,113.225,3.275]],
  ['St Dominic’s shrine',[[746.093,107.79]],[742.447,111.341,4.03]],
  ['St Dominic’s Basilica',[[749.7,107.25]],[757.372,101.667,6.053]]
]
export function paulWalk(colliders){return walk(paulStages,colliders)}
export function nenuLoop(colliders){return walk(bakeryBlock,colliders)}

// Continue all the way down Republic Street to the Old Hospital turn.
// At St Ursula the walk changes direction below the green arch, then
// climbs towards St Christopher beside the retaining wall of the flats.
const lowerUrsulaStages=[
  ...republicShops(fortStages.slice(0,fortStages.findIndex(s=>s[0]==='Hospital Street'))),
  ...francisStages.slice(1,francisStages.findIndex(s=>s[0]==='St Paul Street')),
  ['Old Hospital Street',[[855.111,163.22],[856.102,179.762],[856.421,199.135]],[860.45,205.378,4.32]],
  ['The infirmary arch',[[856.56,212.631],[855.719,216.243]],[878.53,211.423,4.76]],
  ['St Ursula Street',[[844.771,216.196],[834.16,216.315]],[830.751,212.212,4.622]],
  ['The recessed balconies',[[824.077,216.298],[813.655,216.562]],[811.13,220.079,4.462]],
  ['Madonna of Lourdes',[[804.299,216.387]],[807.107,219.94,5.461]],
  ['St Nicholas Street',[[798.93,217.691],[790.016,218.145]],[788.628,216.367,4.671]],
  ['The blue and yellow galleries',[[777.653,218.533],[771.671,218.812]],[766.721,215.834,6.916]],
  ['The narrow lane',[[762.61,218.977]],[757.062,221.336,4.229]],
  ['The Pietà',[[753.678,219.05],[746.016,218.674]],[748.472,221.752,4.892]],
  ['St Dominic Street crossing',[[741.124,218.166],[732.339,217.597]],[729.801,214.327,5.674]],
  ['Number 123',[[725.764,217.654]],[722.287,214.387,4.137]],
  ['The red timber gallery',[[715.921,217.909]],[711.196,214.371,5.042]],
  ['The raised terrace',[[704.868,218.169]],[699.351,221.357,3.419]],
  ['St Christopher Street',[[695.66,218.803],[685.751,218.86]],[682.12,215.79,4.428]]
]
export function lowerUrsulaWalk(colliders){return walk(lowerUrsulaStages,colliders)}

// Take the other crossing to see both faces of the St Dominic descent.
const shrineStages=[
  ['St Francis of Paola',[[804.82,164.39],[803.537,164.712]],[809.184,159.94,4.519]],
  ...uphillPaul,
  ['The St Dominic descent',[[745.691,171.359],[745.847,180.337]],[742.932,185.461,4.731]],
  ['The limestone doorways',[[745.897,193.364]],[748.283,197.524,3.161]],
  ['The corner at St Ursula',[[746.109,206.783],[746.16,218.95]],[748.472,221.752,4.902]],
  ['Pale ironwork',[[752.137,218.913]],[751.109,221.759,4.437]],
  ['The blue galleries',[[763.838,218.685],[776.473,218.369]],[779.517,216.186,5.072]],
  ['Timber balconies opposite the lane',[[789.28,217.735]],[793.583,219.267,5.477]],
  ['The star lamps',[[798.857,217.572],[804.482,217.141]],[807.1,219.94,5.681]],
  ['St Nicholas Street',[[804.238,208.241],[804.541,192.739]],[801.818,187.63,3.803]],
  ['The St Paul crossing',[[804.897,177.745]],[808.304,171.453,5.429]],
  ['St Francis of Paola',[[804.82,164.39]],[809.184,159.94,4.519]]
]
export function shrineLoop(colliders){return walk(shrineStages,colliders)}

// Continue along the splay instead of turning onto the square. The bench
// and the parked cars leave a narrow line on the house side of the road.
const endOfRepublic=fortStages.slice(0,fortStages.findIndex(s=>s[0]==='St Elmo Square'))
const josephStages=[
  ...republicShops(endOfRepublic),
  ['The blue-grey door at 171',[[970.137,-9.485],[973.41,-9.51]],[975.17,-16.19,2.536]],
  ['The dark galleries',[[977.472,-10.185],[985.251,-13.558]],[983.44,-19.18,6.368]],
  ['The terrace',[[990.926,-15.425],[1001.46,-20.061]],[1000.367,-25.117,7.542]],
  ['End of Republic Street',[[1009.536,-23.027],[1014.6,-27.465]],[1012.8,-33.38,6.92]],
  ['St Sebastian Street',[[1016.863,-34.874],[1016.691,-44.84]],[1012.426,-45.424,5.521]],
  ['The old museum gate',[[1016.438,-51.218],[1015,-60]],[1016.901,-70.358,3.586]],
  ['The striped corner',[[1013.41,-61.781],[1011.782,-61.312]],[1008.4,-52.617,10.141]],
  ['The planters',[[1013.366,-60.039],[1013.298,-56.346]],[1009.11,-59.781,1.341]],
  ['St Joseph Street steps',[[1011.91,-55.977],[1002.23,-55.377]]],
  ['The open balconies',[[999.489,-55.269],[992.899,-55.173]],[988.857,-51.502,7.979]],
  ['The limestone arches',[[983.413,-54.798],[973.31,-54.222]],[968.394,-50.243,8.465]],
  ['Fountain Street',[[962.518,-53.219],[956.24,-52.74]],[954.98,-59.462,6.838]],
  ['The foot of the stair',[[947.665,-52.127],[940.812,-51.751]]],
  ['Triq it-Turġien',[[941.319,-31.983],[943.84,-31.443],[946.14,-30.93]]],
  ['Republic Street at Sqaq Toni Bajada',[[946.157,-25.13],[945.88,-10.863],[945.86,-.1]],[953.848,-10.037,6.831]]
]
export function josephWalk(colliders){return walk(josephStages,colliders)}

// The former Examination Centre occupies two halls. Come back along the
// other side through the quiet passage between them and the old school.
const examStages=[
  ['Three pale galleries',[[964.52,-.39],[965.408,2.218]],[960.445,-11.362,6.626]],
  ['St Elmo Square',[[970.51,16.616],[977.32,29.623]],[967.662,26.939,5.331]],
  ['The end of the two halls',[[983.035,32.931],[991.533,35.084]],[986.267,42.405,4.431]],
  ['Mediterranean Street',[[995.541,42.894],[999.166,55.754]],[992.53,59.86,4.726]],
  ['The external stair',[[1001.788,69.721],[1002.228,73.514]],[992.781,78.097,4.653]],
  ['Iermu',[[1001.616,82.105],[1002.045,90.045]],[993.237,93.495,6.249]],
  ['Former Examination Centre',[[1003.4,97.68],[998.481,102.18]],[988.012,96.19,4.531]],
  ['Merchants Street',[[993.384,100.712],[980.123,100.506]],[974.791,96.973,3.161]],
  ['The service lane',[[979.958,93.809],[979.369,74.343]],[977.026,72.632,3.246]],
  ['The school wall',[[978.718,54.106],[978.128,39.077]],[976.11,42.314,4.634]],
  ['The white galleries',[[977.323,33.191],[970.022,18.454]],[963.424,13.147,6.334]],
  ['Three pale galleries',[[965.481,2.263],[964.52,-.39]],[969.087,-14.251,7.515]]
]
export function examLoop(colliders){return walk(examStages,colliders)}

// At the sally port the two pavements share a plan position. Let the
// navigator join the two open mouths so it can preserve the lower level.
const boatStages=[
  ...lowerStages,...annaStages.slice(0,7),
  ['Fountain Street',[[758.523,-162.039],[763.53,-165.07],[761.18,-172.6]]],
  ['Jews’ Sally Port',[[805.799,-184.826]],[790.84,-179.84,4.757]],
  ['The quay',[[794.77,-180.92],[798.87,-163.78],[804.17,-146.128]]],
  ['Maori on Boat Street',[[809.86,-127.06]],[814.39,-131.772,2.364]]
]
const michaelStages=[
  ...christopherStages.slice(0,christopherStages.findIndex(s=>s[0]==='Old Mint Street')+1),
  ['St Charles Street',[[670.48,-183.95],[678.32,-185.72]],[683.551,-181.174,2.05]],
  ['The circular window',[[695.32,-183.78]],[693.55,-187.771,4.84]],
  ['The workshop steps',[[702.16,-183.862],[712.06,-186.17]],[706.352,-187.88,4.238]],
  ['St Christopher Street',[[696.48,-184.711],[670.48,-183.95],[674,-218.14]]],
  ['West Street',[[673.54,-225.75],[696.6,-226.86],[699.8,-238.66]],[700.05,-231.24,4.991]],
  ['St Michael Street',[[697.4,-250],[696.18,-260]],[694.921,-275.2,3.42]],
  ['Through the double arch',[[694.54,-274],[693.88,-282],[693.25,-290.71]]],
  ['Marsamxett Street',[[700.05,-297.76],[720,-294]],[725.42,-285.18,8.12]],
  ['The house on the bend',[[731,-293],[746.54,-294.03]],[733.62,-284.197,7.96]]
]
const bavariaStages=[
  ['The house on the bend',[[746.54,-294.03]]],
  ['The Gunpost Bar',[[736.625,-300.678]],[741.682,-305.643,3.963]],
  ['St Sebastian Street',[[742.92,-293.7],[749.32,-277.27],[758,-257.91],[763,-241]]],
  ['The West Street corner',[[766.712,-232.619]],[754.914,-225.664,7.453]],
  ['Auberge de Bavière',[[772.331,-216.528],[777.742,-205.103]],[761.05,-202.383,7.24]],
  ['Above the sally port',[[780.4,-183],[779.09,-177.04],[781.261,-167.24]]],
  ['Ġendus',[[772.8,-156.9]],[767.86,-169.274,4.35]]
]
export function boatWalk(colliders){return walk(boatStages,colliders)}
export function michaelWalk(colliders){return walk(michaelStages,colliders)}
export function bavariaWalk(colliders){return walk(bavariaStages,colliders)}

// Walk the shop windows at street level and look back towards the palace
// before turning into the narrow lane by the hanging red easel.
const palaceTurn=[
  ['The carved palace bracket',[[525.7,-9.62],[539.8,-6.15],[575.4,-2.67],[591.67,-1.405],[599.36,-1.29]],[596.945,2.977,7.126]]
]
const returnStages=[
  ...palaceTurn,
  ...republicShops(fortStages.slice(1,25)),
  ['The St Nicholas tablet',[[802.965,-2.474],[799.982,-3.481],[797.039,-3.99]],[800.814,-7.022,2.421]],
  ['Gallery beside 213',[[797.55,-7.34]],[801.028,-17.941,4.716]],
  ['The ochre cases',[[798.737,-23.174],[798.748,-39.362],[798.329,-46.51]],[801.273,-38.35,8.216]],
  ['St Joseph Street corner',[[799.117,-54.954],[798.671,-57.423]],[795.879,-48.485,5.21]]
]
const mintStages=[
  ...palaceTurn,...northStages.slice(1,13),
  ['Fondazione Manoel',[[593.616,-169.631]],[595.769,-174.067,6.076]],
  ['The ochre and indigo galleries',[[581.593,-170.119],[571.373,-169.782]],[575.67,-173.558,6.963]],
  ['Carmelite stonework',[[560.68,-171.279],[554.417,-169.639]],[555.772,-173.739,15.264]],
  ['Old Mint Street',[[540.074,-171.889],[527.147,-171.615]],[520.262,-167.872,5.873]],
  ['St Elias',[[512.92,-170.562],[509.68,-171.923]],[506.472,-173.686,4.522]],
  ['The twin columns',[[509.196,-181.557],[506.814,-190.419]],[510.263,-186.185,6.748]],
  ['West Street',[[507.714,-204.997],[508.344,-223.339],[515.735,-224.45]],[520.643,-221.996,5.173]],
  ['The white boxes',[[527.525,-224.516],[542.618,-225.228]],[548.209,-222.209,5.669]],
  ['The Xerri plaque',[[546.633,-223.441]],[547.643,-221.461,3.227]],
  ['Casa Bolino',[[557.231,-224.821],[565.16,-228.08]],[570.392,-221.887,7.679]],
  ['The square galleries',[[573.811,-227.519],[583.174,-228.42]],[589.023,-221.979,8.243]],
  ['The West Street tablet',[[592.806,-225.45],[600.673,-224.899]],[603.841,-222.055,4.541]],
  ['Stacked iron balconies',[[607.078,-225.8],[610.867,-227.04]],[605.972,-222.561,7.933]]
]
const forniStages=[
  ...palaceTurn,...northernLeg.slice(1),
  ['Bowed balconies',[[608.62,-108.83]],[611.019,-114.643,6.064]],
  ['The literary movement',[[621.442,-110.457],[630.38,-107.96]],[630.728,-114.85,4.736]],
  ['The Coleridge',[[637.184,-110.225],[643.87,-108.14]],[640.33,-114.791,3.469]],
  ['The carved gates',[[653.675,-111.239],[663.95,-114.18]],[664.172,-108.023,3.127]],
  ['St Christopher Street',[[673.19,-111.08],[687.633,-111.331]],[684.941,-115.082,4.647]],
  ...eagleStages.slice(17,21),
  ['Blue galleries on Bull Street',[[707.91,-163.61],[702.38,-164.15]],[701.04,-160.241,5.215]],
  ['Madonna of All Souls',[[708.36,-163.39]],[712.63,-159.26,4.158]],
  ['The roundel and grille',[[716.55,-162.431]],[717.137,-159.065,4.945]],
  ['Number 6',[[727.25,-163.14]],[727.602,-159.123,1.864]],
  ['St Dominic Steps',[[739.913,-162.492],[740.513,-154.341],[740.457,-136.512]],[740.45,-124.672,1.601]],
  ...eagleStages.slice(23)
]
export function stNicholasWalk(colliders){return walk(returnStages,colliders)}
export function mintWalk(colliders){return walk(mintStages,colliders)}
export function forniWalk(colliders){return walk(forniStages,colliders)}

// Leave the theatre approach for the restaurants on Old Bakery. The
// pedestrian section is deliberately routed through the St Patrick arch.
const patrickStages=[
  ...theatreStages.slice(0,6),
  ['The rounded balconies',[[500.429,-109.005]],[501.358,-112.705,6.19]],
  ['Gambit',[[489.902,-108.595],[486.896,-107.573]],[486.415,-112.495,2.406]],
  ['Kamy',[[482.13,-107.776]],[481.269,-112.312,2.094]],
  ['Rubino',[[469.621,-108.496],[455.764,-108.457],[450.676,-106.867]],[451.372,-112.089,2.788]],
  ['The Iber&Co arch',[[441.777,-108.781],[436.86,-106.53]],[436.593,-111.73,2.98]],
  ['The Sacred Heart',[[426.223,-106.222]],[432.264,-111.576,10.361]],
  ['Legligin',[[426.89,-116.344],[426.711,-125.813]],[432.062,-123.85,2.342]],
  ['The twin balconies',[[425.804,-135.019],[424.37,-143.18]],[431.544,-146.146,5.988]],
  ['The shutter at Old Mint',[[426.264,-155.344],[426.534,-170.467]],[418.534,-166.96,3.315]],
  ['St Patrick arch',[[427.11,-179.684],[428.133,-188.489]],[421.77,-188.444,3.27]],
  ['Under the white vault',[[424.225,-188.388],[419.514,-188.424],[415.302,-188.805]],[405.324,-189.654,4.844]],
  ['St Patrick Street',[[406.991,-189.354],[394.444,-191.878],[381.957,-193.893]],[377.466,-191.061,7.313]],
  ['The flag brackets',[[366.824,-195.25],[356.345,-197.069]],[352.236,-195.204,7.56]],
  ['St John Street',[[348.665,-198.911],[341.79,-198.922],[341.944,-184.076]],[346.101,-180.73,5.63]],
  ['The blue Madonna',[[342.675,-170.785],[337.697,-170.94]],[337.32,-167.309,2.728]]
]
const carmelStages=[
  ['The corner niche',[[425.26,-106.5]],[432.264,-111.576,10.361]],
  ['The optician',[[413.643,-108.643],[400.142,-107.124]],[401.348,-113.826,2.494]],
  ['Mulberry Suites',[[390.934,-107.672],[378.572,-106.041]],[375.815,-113.556,3.291]],
  ['Seven lights at number 28',[[367.393,-107.786]],[365.66,-113.462,4.468]],
  ['The blue bistro window',[[356.331,-109.047],[347.62,-109.43]],[347.602,-113.253,2.056]],
  ['Guzé',[[340.8,-107.9],[341.64,-115.626]],[345.051,-115.741,1.968]],
  ['Number 73',[[342.527,-128.837],[341.499,-146.68]],[345.561,-146.683,4.484]],
  ['The St John corner',[[342.213,-158.963],[342.337,-169.231]],[347.469,-172.315,5.03]],
  ['Old Mint balconies',[[353.834,-168.638],[369.413,-169.664],[381.816,-169.808]],[386.403,-172.664,7.09]],
  ['The red galleries',[[390.241,-169.176]],[391.256,-166.361,5.483]],
  ['St Lucia crossing',[[402.485,-169.45],[417.051,-169.481],[427.047,-171.134]],[420.231,-173.69,4.61]],
  ['Żekka House',[[437.13,-170.86]],[437.479,-175.525,3.762]],
  ['Carmel Street',[[450.563,-170.836],[466.337,-170.787],[466.602,-175.913]],[469.523,-177.438,3.553]],
  ['The blue case',[[466.098,-177.711]],[469.531,-177.341,3.309]],
  ['The central planter',[[467.606,-181.361],[467.657,-185.229]],[464.136,-189.312,5.343]],
  ['The green galleries',[[466.292,-192.035],[466.728,-201.347]],[464.311,-202.356,5.862]],
  ['Carmelita',[[467.353,-212.468],[467.198,-223.822],[475.105,-224.615]],[474.285,-221.128,3.273]],
  ['West Street at Old Theatre',[[488.198,-223.532],[506.953,-224.121]],[501.493,-220.819,4.856]]
]
export function patrickWalk(colliders){return walk(patrickStages,colliders)}
export function carmelWalk(colliders){return walk(carmelStages,colliders)}

// Start at the clipped corner above Melita. Turn round the Admiralty
// portico and follow South Street to the blue galleries by the curtain.
const admiraltyStages=[
  ['Old Mint at Melita',[[242.423,-166.973]],[235.94,-171.889,6.779]],
  ['Admiralty House galleries',[[229.24,-168.533],[204.832,-167.392],[181.447,-166.388]],[177.896,-169.891,7.246]],
  ['South Street',[[165.481,-167.445],[163.894,-176.305]],[167.412,-180.342,6.273]],
  ['Admiralty House',[[162.213,-185.18]],[166.562,-184.622,9.057]],
  ['Sotto',[[164.755,-197.064],[165.324,-205.486]],[161.514,-208.976,2.896]],
  ['Osborne Hotel',[[162.967,-214.312],[161.496,-218.532]],[166.352,-230.654,8.153]],
  ['The two flags',[[161.793,-230.563]],[165.439,-230.71,5.042]],
  ['Palazzo Laparelli',[[162.236,-238.576],[161.026,-245.408]],[166.234,-244.063,6.074]],
  ['I Pupi',[[164.158,-248.913]],[159.758,-250.46,2.577]],
  ['Triq l-Inġinieri',[[162.283,-261.697],[162.628,-268.339]],[145.795,-264.345,6.347]],
  ['Bonheur Guest House',[[154.483,-267.413],[141.946,-268.938]],[140.295,-264.243,3.518]],
  ['The blue galleries',[[124.64,-268.657],[115.382,-269.183]],[115.73,-263.819,8.253]],
  ['Windmill Street',[[105.564,-269.906]],[111.518,-263.993,6.913]]
]
// Approach the warehouse from above, then turn below it for the paired
// reliefs. Follow the grade back to the view down St Patrick Street.
const falconeriaStages=[
  ['Osborne Hotel',[[161.496,-218.532]],[166.321,-228.284,5.861]],
  ['The red shutters',[[167.271,-219.23],[174.198,-218.537]],[174.312,-223.772,5.381]],
  ['Casa Scaglia',[[181.992,-220.474],[187.52,-222.849]],[188.317,-216.666,3.736]],
  ['The red pillar box',[[192.637,-221.468],[195.139,-222.477]],[195.32,-220.04,1.174]],
  ['The wine-red gallery',[[198.249,-217.746]],[202.763,-223.126,6.357]],
  ['Vassalli steps',[[203.619,-220.364],[219.886,-220.914],[233.391,-221.238]],[242.255,-224.164,3.256]],
  ['Melita Street',[[238.87,-222.186],[238.395,-231.911]],[241.624,-227.895,3.307]],
  ['The Falconeria',[[236.691,-247.272]],[241.47,-247.102,4.818]],
  ['San Bjaġju steps',[[238.267,-259.812],[238.709,-275.133],[240.284,-281.878]],[247.31,-275.764,3.734]],
  ['The fortifications centre',[[254.32,-282.356],[268.982,-282.073],[272.47,-288.31],[278.19,-294.36]],[268.037,-299.632,10.151]],
  ['The old furniture sign',[[272.738,-284.423],[271.28,-269.401],[270.498,-258.57],[270.584,-249.183],[271.023,-245.098]],[266.786,-245.124,6.989]],
  ['St Mark Street',[[270.908,-233.9],[271.706,-220.372]],[257.23,-224.495,5.005]],
  ['The Carmelite dome',[[272.051,-210.266],[280,-207.9]],[353.722,-197.528,9.866]],
  ['The carved head',[[302.196,-204.476],[319.306,-202.38],[325.727,-201.76]],[326.156,-198.113,3.492]],
  ['The St Patrick lantern',[[331.365,-200.519]],[331.033,-197.941,2.163]]
]
const miceliStages=[
  ['Madonna and Child',[[509.56,-221.78]],[506.476,-227.092,5.823]],
  ['The Britto plaque',[[507.15,-224.31]],[505.71,-227.156,1.438]],
  ['Zizka Kitchen',[[503,-222.86]],[499.731,-227.349,2.464]],
  ['St Paul Modern Buildings',[[495.477,-224.126]],[499.789,-226.716,6.753]],
  ['Carmel Street',[[481.971,-224.273],[467.832,-224.311]],[464.309,-211.269,5.764]],
  ['St Lucia Street',[[452.316,-224.893],[431.785,-225.637],[431.286,-242.993]],[436.459,-250.073,6.143]],
  ['The side counter',[[434.12,-253.14]],[437.891,-255.265,2.763]],
  ['Miceli Store',[[431.49,-261.55],[437,-263.57]],[440.721,-259.812,2.818]]
]
export function admiraltyWalk(colliders){return walk(admiraltyStages,colliders)}
export function falconeriaWalk(colliders){return walk(falconeriaStages,colliders)}
export function miceliWalk(colliders){return walk(miceliStages,colliders)}

// The museum and ferry are linked by the lower line of St Mark Street.
// Keep the last leg on the quay, clear of the queue shelters.
const ferryStages=[
  ['The fortifications centre',[[278.19,-294.36]],[268.72,-299.31,8.535]],
  ['The museum doors',[[276.236,-300.457]],[270.72,-302.59,2.35]],
  ['The bend below the bastion',[[279.67,-304.21],[286.48,-304.89],[292.4,-303.98]],[301.973,-301.52,2.94]],
  ['Under Great Siege Road',[[298.98,-302.44],[319.7,-297.01]]],
  ['Cockney’s',[[337.67,-292.21],[348.99,-289.76],[351.289,-289.474]],[351.083,-286.058,3.578]],
  ['The terrace',[[363.46,-286.434],[368.06,-285.94]],[359.601,-294.55,3.688]],
  ['Boat Street',[[380.23,-287.27],[388.7,-300.51],[385.26,-305.29]],[378.104,-313.428,1.866]],
  ['The ferry shelters',[[381.438,-313.271],[376.395,-317.731]],[380.345,-321.689,2.333]],
  ['Marsamxett ferry landing',[[374.682,-321.753],[376.33,-324.61],[381.61,-327.11],[385.29,-331.029]],[374.089,-326.294,.706]]
]
const porticelloStages=[
  ['The old Marine Police Station',[[342.655,-317.847]],[327.816,-328.761,9.965]],
  ['Porticello',[[338.54,-321.419]],[330.72,-330.141,7.215]],
  ['The stone arches',[[334.261,-320.138],[328.092,-311.654],[319.562,-316.684],[315.055,-324.713]],[320.65,-326.74,4.264]],
  ['Entrance to the vault',[[312.171,-331.36],[311.125,-335.56]],[316.214,-338.427,4.606]],
  ['Under the vault',[[315.293,-337.881],[319.74,-340.472]],[324.309,-342.845,1.558]],
  ['The sea doorway',[[324.31,-342.847],[325.49,-343.518]],[321.906,-347.404,2.95]],
  ['Quay arches',[[326.39,-344.198]],[321.914,-347.448,2.986]]
]
const windmillStages=[
  ['Sappers Street',[[163.1,-263.75]],[156.053,-286.12,9.966]],
  ['At the pub',[[162.42,-269.11],[138.04,-268.27],[113.88,-265.167]],[117.63,-271.421,2.491]],
  ['Windmill Street',[[102.32,-267.25],[106.33,-288.17],[111,-303]],[114.121,-298.293,4.941]],
  ['The round gallery',[[110.31,-314.07],[109.4,-317.1]],[118.392,-312.606,8.493]],
  ['House of Four Winds',[[118.18,-320.24],[128.57,-329.25]],[123.42,-332.856,4.408]],
  ['South Street',[[157.3,-321.15],[169.6,-317.15],[203.71,-303.42],[199.46,-290.58]],[193.813,-281.99,9.158]],
  ['St Andrew Street',[[194.606,-285.824],[202.611,-283.938],[209.09,-283.45]],[201.575,-281.961,7.448]],
  ['The lower battery',[[215,-299.17],[223.34,-321.37],[217.9,-329.41]],[224.23,-339.195,1.56]]
]
const spireStages=[
  ['Miceli Store',[[431.49,-261.55]],[437.49,-260.185,2.693]],
  ['The harbour wall',[[446.8,-279.41],[453.75,-283.17],[463.77,-283.63]],[478.744,-288,3.118]],
  ['The blue galleries',[[482.94,-283.177],[486.642,-287.414]],[493.907,-278.21,10.925]],
  ['The cream balconies',[[496.953,-287.171]],[501.671,-279.92,10.314]],
  ['The cathedral spire',[[514.37,-284.61],[530.23,-286.32]],[524.56,-266.053,29.573]]
]
export const ferryWalk=colliders=>walk(ferryStages,colliders)
export const porticelloWalk=colliders=>walk(porticelloStages,colliders)
export const windmillWalk=colliders=>walk(windmillStages,colliders)
export const spireWalk=colliders=>walk(spireStages,colliders)

// The Customs House road passes under the masonry. It stays on the
// harbour level, independently of the ramp to the upper town.
export const lascarisWalk=colliders=>walk([
  ['Lascaris Wharf',[[123.04,380.54]],[126.1,390.2,4.09]],
  ['Barrakka Lift',[[134.21,377.76],[143.95,376.462]],[142.5,358.8,.38]],
  ['St Publius',[[145.14,378.29]],[145.73,382.5,3.89]],
  ['The Customs House',[[150.96,373.29],[159.68,369.97]],[162.9,381.2,4.88]],
  ['The road tunnel',[[168.59,368.35],[185.26,365.66]],[199.12,365.42,3.29]],
  ['The far arch',[[192.23,365.47],[196.93,366.56],[220.43,365.17],[223.99,366.82]],[217.22,366,5.11]],
  ['The harbour bend',[[238.57,364.22],[248.84,357.43],[253.22,350.55],[263.21,349.98]],[272.36,332.15,7.66]],
  ['Our Lady of Liesse',[[273.491,348.11]],[271.6,330.5,8.02]]
],colliders)

// Stay below St Barbara Bastion. The parapet and the stair are only a
// few metres apart in plan, but have very different ground heights.
export const liesseWalk=colliders=>walk([
  ['Our Lady of Liesse',[[273.491,348.11]],[271.6,330.5,8.02]],
  ['The Harbour Club',[[271.41,337.54],[281.51,329.42],[285.84,330.35]],[292.2,332.1,2.18]],
  ['The strapped door',[[290.89,324.31],[302,317.6]],[305.8,322,1.98]],
  ['Liesse Hill',[[306.7,309.41],[332,282]],[328.39,280.35,2.5]],
  ['Victoria Gate',[[339.15,281.05],[341.53,275.69]],[344.53,269.38,3.47]],
  ['Head of the steps',[[345.97,277.22],[372.2,281.35]],[388.15,283.12,1.52]],
  ['Nix Mangiari',[[405.3,285.05],[422,286.92]],[434.07,288.27,1.47]],
  ['Barriera Wharf',[[434.07,288.27],[440.26,295.53]],[418.88,290.93,7.15]]
],colliders)

export const boatsWalk=colliders=>walk([
  ['The water taxis',[[322.6,339.22]],[319.13,346.2,.8]],
  ['The striped awnings',[[316,343]],[319,345.6,.14]],
  ['Barriera Stores',[[316.14,333.17],[345.19,319.3],[360,319]],[356.61,307.6,7.59]],
  ['Green galleries',[[360.25,315.12]],[356.6,307.6,8.28]],
  ['The open arch',[[378.71,302.3]],[373.62,297.59,8.36]],
  ['The end of the stores',[[389.54,295.71],[409.86,292.18]],[400.91,289.24,5.04]],
  ['Foot of the steps',[[440.26,295.53],[453.5,303.8]],[414.92,283.31,4.92]]
],colliders)

export const barbaraWalk=colliders=>walk([
  ['Iniala Harbour House',[[400.79,279.12]],[401.91,270.12,9.49]],
  ['The olive trees',[[417,278.6],[436,280.74]],[438.73,283.78,3.11]],
  ['The navy gallery at 26',[[467,284.22],[467.75,286.65]],[468.8,277.1,5.58]],
  ['Looking back along the bastion',[[490,286.4],[493.8,288.3]],[471.1,277,9.35]],
  ['The ochre gallery',[[512,288.43],[534,290.46],[540.11,292.12]],[538.5,284.3,6.14]]
],colliders)

export const pixkerijaWalk=colliders=>walk([
  ['St Barbara curtain',[[453.5,303.8]],[414.92,283.31,4.92]],
  ['Below the bastion',[[497.16,300.78],[537,304.55]],[529.71,294.6,15.66]],
  ['The corner above the stores',[[561.59,306.77]],[538.54,284.28,5.68]],
  ['The open balconies',[[590.5,321.817]],[593.8,312.5,4.78]],
  ['The market approach',[[619.09,326.52],[649.87,337.26],[654.89,339.43]],[637.82,351.65,10.33]],
  ['Il-Pixkerija',[[652.22,356.71]],[638.2,351.8,6.07]],
  ['The old sanitary office',[[648.373,358.31]],[655.8,362,7.53]]
],colliders)

// Keep the two neighbouring hotels on opposite sides of St Paul Street.
// The cross street at the foot of the market stays open in both directions.
export const paolinaWalk=colliders=>walk([
  ['MEME',[[440.98,166.419]],[438.751,172.008,3.267]],
  ['TEN-02',[[444.236,167.61]],[444.703,172.132,3.064]],
  ['Il-Ġifen',[[450.29,168.951]],[453.726,171.954,2.635]],
  ['The western belfry',[[453.211,169.323]],[452.73,165.934,18.235]],
  ['St Paul’s Shipwreck',[[457.272,169.885]],[459.575,165.561,6.346]],
  ['APS House',[[462.076,169.411]],[467.569,171.61,4.032]],
  ['The oratory',[[468.93,169.151]],[471.33,165.737,4.154]],
  ['Le Parisot',[[480.27,169.655]],[481.65,167.91,3.171]],
  ['Old Theatre Street',[[512.014,168.742],[516.105,165.31]],[513.12,161.36,2.87]],
  ['The market arches',[[516.053,169.024],[536.593,169.443]],[542.539,166.21,5.13]],
  ['Palazzo Paolina',[[559.216,169.087],[581.398,172.136]],[580.91,163.625,6.308]],
  ['Beati Paoli',[[579.27,167.076]],[579.242,173.89,2.761]],
  ['Paulos Valletta',[[584.582,165.616]],[583.33,173.891,5.417]],
  ['Snug Café',[[588.08,166.801]],[587.501,173.965,1.424]],
  ['Archbishop Street',[[600.98,168.617]],[601.51,180.71,4.15]]
],colliders)

export const lvantWalk=colliders=>walk([
  ['Xemxi',[[516.105,165.31]],[513.12,161.36,2.857]],
  ['The upper flight',[[516.377,169.499],[517.216,175.892]],[516.71,198.79,.82]],
  ['The landing',[[516.71,201.235]],[516.4,216.85,.56]],
  ['St Ursula Street',[[516.369,221.683]],[530.221,218.68,3.43]],
  ['The lower flight',[[516.12,227.99],[515.52,243.699]],[515.23,253.18,.73]],
  ['East Street',[[515.183,257.154]],[515.709,247.76,1.5]],
  ['The blue cases',[[532.103,259.064],[546.678,261.017]],[546.066,256.718,5.179]]
],colliders)

export const mediterranWalk=colliders=>walk([
  ['The Old Prison flats',[[697.682,304.611]],[718.06,296.93,12.053]],
  ['The garden side',[[721.573,306.66]],[718.4,296.933,15.097]],
  ['The timber cases',[[742.55,306.801],[757.12,305.198]],[761.12,299.658,12.566]],
  ['The court',[[775.62,305.768]],[761.067,299.435,11.157]],
  ['The Bell',[[795.384,304.66],[803.18,299.772]],[795.4,293.52,2.531]],
  ['The rising street',[[808.364,292.8],[807.51,271.32]],[803.69,267.18,4.668]],
  ['St Paul at Wells Street',[[806.641,259.562]],[803.7,266.6,5.043]]
],colliders)

export const ibjarWalk=colliders=>walk([
  ['The suspended lamps',[[804.25,171.7]],[804.52,193.93,6.15]],
  ['The washing lines',[[804.23,194.72]],[805.82,206.24,5.331]],
  ['Arcipierku Mini Market',[[805.54,226.62]],[800.736,224.124,3.431]],
  ['The corner at Wells Street',[[805.125,248.331],[806.641,259.562]],[803.65,266.62,5.04]],
  ['The blue gallery',[[803.17,260.601]],[799.24,267.923,8.79]],
  ['The loggias',[[807.82,260.869],[829.57,241.66]],[822.8,229.91,7.155]]
],colliders)

export const shoreWalk=colliders=>walk([
  ['Fort St Elmo ticket office',[[976.07,178.93]],[986.8,172.5,2.791]],
  ['The Malta Experience',[[962.36,173.876],[948,158],[938.728,153.668],[946.051,179.27]],[952.887,185.351,2.427]],
  ['The visitor terrace',[[947.62,180.49],[951.25,183.94],[958.34,192.04],[965.13,199.27]],[953.46,190.77,3.357]],
  ['The green handrails',[[958.34,192.04],[951.25,183.94],[947.62,180.49],[941.224,192.759]],[949.98,204.32,.171]],
  ['The side landing',[[950.529,205.068]],[945.91,209.738,.144]],
  ['The shore steps',[[956.12,212.463],[959.743,217.537]],[941.56,193.21,1.263]]
],colliders)

// Begin facing the three bronzes. Loop behind the pool to the tree-lined
// edge of the square, then return along the unobstructed bridge approach.
export const tritonWalk=colliders=>walk([
  ['Triton Fountain',[[-31,.8]],[-62.41,2.37,5.5]],
  ['The scalloped drum',[[-41,10],[-50,20],[-67,22]],[-64.1,9.21,2.3]],
  ['The western rim',[[-78,17],[-83,6]],[-62.41,2.37,4.7]],
  ['VisitMalta',[[-83,-7],[-73,-21],[-69.63,-43.807]],[-77.2,-48.8,2.31]],
  ['St John Bastion',[[-54,-25],[-32,-18],[-11.94,-16.12]],[16.15,-36,4.18]],
  ['City Gate bridge',[[-7.16,-10.34],[-4.67,.8],[8,.8]],[34,.8,5.01]]
],colliders)

export const counterguardWalk=colliders=>walk([
  ['City Gate bridge',[[-11.94,-16.12]],[19,.8,1]],
  ['Triton Square',[[-19,.8],[-20.1,18.55]],[-62.41,2.37,5.81]],
  ['The first arch',[[-21.02,68]],[-22.92,75.44,2.22]],
  ['The lower path',[[-22.92,75.44],[-27.93,93.99],[-31.964,101.503]],[-40.7,108.7,2.69]],
  ['Binja Laparelli',[[-35.664,110.598]],[-41.6,108.6,2.11]],
  ['The second arch',[[-36.73,121.79]],[-39.37,128.74,2.117]],
  ['Binja Ġlormu Cassar',[[-39.37,128.74],[-47.941,141.923]],[-59.3,151.1,2.82]],
  ['The powder magazine',[[-53.33,142.85]],[-59.7,137.1,2.6]]
],colliders)

export const nelsonWalk=colliders=>walk([
  ['Triton Fountain',[[-31,.8]],[-62.41,2.37,4.42]],
  ['The timber kiosks',[[-35,24],[-58,39]],[-65.7,42.5,1.5]],
  ['The ticket machines',[[-62,52],[-58,66],[-59.61,69.17]],[-60.64,72.89,1.01]],
  ['The first ticket booth',[[-67,72]],[-65.6,77.2,1.91]],
  ['The shelters',[[-76,78],[-100,110]],[-98.05,118.15,2.69]],
  ['Stand A15',[[-112,126],[-122,143]],[-123.59,139.73,2.41]]
],colliders)

export const barrakkaLaneWalk=colliders=>walk([
  ['Barrakka Suites',[[207.12,229.31]],[214.2,234.4,5.18]],
  ['The high fanlights',[[206.73,245.06]],[214.3,243.7,5.57]],
  ['The blue gallery',[[211.88,268.63]],[218.1,258.5,4.5]],
  ['The red canopy',[[211.6,273.12]],[208.65,269.33,2.98]],
  ['St Anthony Street',[[229.34,276.47]],[237.3,270.4,7.61]],
  ['The ochre rooms',[[239.37,274.29]],[245.4,269.4,10.21]]
],colliders)

// The gallery on the upper road and the quay below share a skyline,
// but they have separate walking routes on opposite sides of the wall.
export const pilarWalk=colliders=>walk([
  ['Our Lady of Pilar',[[640.81,-223.41]],[642.82,-228.21,6.876]],
  ['Number 50',[[647.57,-224.199]],[653.12,-228.361,6.191]],
  ['St Christopher Street',[[658,-225.1],[673.54,-225.75]],[664.23,-228.21,8.367]],
  ['The West Street corner',[[683,-226.387],[696.6,-226.86]],[687.29,-230.076,5.366]],
  ['St Michael Street',[[696.315,-238.19],[695.92,-271.91]],[701.44,-283.75,5.341]],
  ['Marsamxett balconies',[[691.38,-297.91],[670.21,-301.14]],[660.2,-285.1,6.12]]
],colliders)

export const germanWalk=colliders=>walk([
  ['The glazed terrace',[[552.08,-336.518]],[560.1,-335.4,2.416]],
  ['The old restaurant',[[554.923,-328.08],[570.3,-325.33]],[572.3,-333.1,2.032]],
  ['German Curtain',[[594.18,-333.24],[625,-341]],[634.5,-329.46,9.297]],
  ['Boat Street stores',[[652.24,-346.77],[671.8,-343.5]],[667.1,-326.8,3.129]],
  ['The slipway',[[693.13,-337.19],[710,-335.21]],[703,-330.13,2.021]],
  ['Below the Gunpost',[[739.6,-327.21],[757.25,-323.84],[762.91,-315.21],[764.43,-309.99]],[759.2,-306.1,20.53]],
  ['The bend in the quay',[[770.18,-278.59],[776.14,-253.81]],[765.9,-267.14,8.674]],
  ['Jews’ Sally Port',[[792.5,-222.97],[806.39,-184.24]],[790.1,-179.77,4.28]],
  ['The octopus at Maori',[[821.17,-153.14],[826.2,-148.67]],[820.511,-137.13,3.08]]
],colliders)

export const pintoWalk=colliders=>walk([
  ['The return wing',[[1066.7558,-118.8977]],[1054.8,-131.9,10.75]],
  ['The barred windows',[[1058.27,-124.62]],[1054.8,-131.9,1.99]],
  ['Iron galleries',[[1074.6528,-108.8989]],[1070.8,-127.2,7.058]],
  ['Pinto Stores',[[1089.0304,-102.4071]],[1102.3,-111.9,11.689]],
  ['The ground floor',[[1092.0281,-105.9603]],[1102.3,-111.9,3.667]],
  ['The eastern arcade',[[1111.25,-100.08],[1132.16,-87.56]],[1135.33,-93.6,8.195]]
],colliders)

export const orthodoxWalk=colliders=>walk([
  ['Greek Orthodox Church',[[704.03,105.69]],[710.4,112.14,5.816]],
  ['The copy shop',[[705.58,108.83]],[706.4,112.207,3.064]],
  ['The gilded crosses',[[709.13,108.553]],[710.3,112.23,2.599]],
  ['The stone scrolls',[[714.55,105.72],[724.88,105.545]],[728.63,111.21,9.414]],
  ['C. Camilleri Dolceria',[[731.77,105.507]],[732.304,99.741,3.584]],
  ['The vine',[[733.88,105.96]],[724.1,111.6,6.796]],
  ['The green shutter',[[737.04,106],[738.08,109.43]],[739.1,112.02,2.139]]
],colliders)

// Two continuous pavement walks meeting at the west corner of the museum.
// Keep the cross-street approaches open for free movement in either direction.
export const friaryWalk=colliders=>walk([
  ['Collis Williams',[[211.863,.045]],[215.3,8.903,5.29]],
  ['APS Bank',[[218.58,-.352]],[220.615,8.551,6.606]],
  ['The friary door',[[224.79,3.867]],[222.285,-2.501,3.938]],
  ['St Francis of Assisi',[[231.747,5.092]],[231.771,-2.54,7.108]],
  ['The round balconies',[[235.362,.746]],[231.529,7.863,8.718]],
  ['The corner statue',[[241.694,2.051]],[238.709,-1.802,3.416]],
  ['Tiffany’s',[[245.098,.932]],[247.965,7.77,7.485]],
  ['Auberge de Provence',[[247.189,3.757]],[250.4,-3.268,7.9]]
],colliders)

export const museumWalk=colliders=>walk([
  ['The Melita corner',[[243.02,2.47]],[249.41,-3.194,6.68]],
  ['The museum shops',[[254.602,3.421]],[256.486,-3.34,3.158]],
  ['The tall arch',[[259.584,.413]],[257.711,7.892,4.162]],
  ['The museum entrance',[[271.09,5.18]],[272.71,-3.63,6.959]],
  ['Gopaldas',[[282.686,1.123]],[285.842,7.921,3.867]],
  ['Amorino',[[291.723,1.928]],[294.712,7.796,3.334]],
  ['Solaris',[[297.477,4.42]],[297.364,-4.074,3.696]],
  ['Carts Street',[[304.352,4.229]],[309.376,-3.63,5.917]],
  ['Rjali',[[310.642,.572]],[312.545,7.852,4.679]],
  ['King’s Own',[[320.623,4.853]],[324.743,-3.652,5.407]],
  ['Frank Zampa',[[330.329,4.212]],[330.706,-3.628,2.775]],
  ['Royal Pharmacy',[[335.46,4.127]],[336.01,-3.639,6.71]],
  ['St John Street',[[343.65,2.4]],[337.328,7.958,3.747]]
],colliders)

// Continue from the watchmaker to the fountain, then look back across
// the square before rejoining the pedestrian axis at the Courts of Justice.
export const johnSquareWalk=colliders=>walk([
  ['The green kiosk',[[344.92,3.391]],[350.2,9.8,2.719]],
  ['The cathedral towers',[[346.735,9.948],[347.251,14.318]],[357.66,41.409,17.423]],
  ['The lion fountain',[[351.946,13.74]],[357.129,12.809,3.399]],
  ['The red boxes',[[354.393,9.341]],[356.649,7.65,1.654]],
  ['The Savoy',[[353.684,2.934]],[352.213,-3.255,5.439]],
  ['Celio',[[364.335,.585]],[364.706,5.669,2.587]],
  ['The relief',[[369.576,-1.181]],[368.094,5.528,6.371]],
  ['L’Occitane',[[373.091,-.09]],[375.192,5.49,2.655]],
  ['The six columns',[[384.27,1.867],[399.453,3.854]],[400.41,-10.34,8.218]],
  ['St Lucia Street',[[416.158,1.078],[426.427,3.598]],[432.027,-3.679,5.832]]
],colliders)

// Walk inside the arcade at both ends. Keep the shop cases and café
// furniture to the right and the benches on the Republic Street side.
export const reginaWalk=colliders=>walk([
  ['The arcade entrance',[[427.72,9.242]],[437.152,9.066,4.29]],
  ['Swarovski',[[433.928,8.894]],[433.172,11.61,3.116]],
  ['Pavement lights',[[438.541,8.893]],[440.635,9.287,.035]],
  ['Yolé',[[442.216,8.589]],[442.94,11.08,2.279]],
  ['Dr Juice',[[448.398,8.571]],[448.414,10.798,2.728]],
  ['Cost. Borg',[[454.323,8.211]],[454.739,10.558,2.424]],
  ['Kingsway',[[461.939,7.986]],[462.643,10.174,2.292]],
  ['The corner arch',[[468.947,7.427]],[471.396,7.33,4.879]],
  ['Republic Square',[[473.935,7.334],[481.252,4.039],[488.4,5.62]],[489.801,48.44,12.206]]
],colliders)

// Take either branch through the Melita crossing. The two guides use the
// same lane widths and collision sweeps as the player on foot.
export const melitaWalk=colliders=>walk([
  ['Tiffany’s',[[241.87,2.46]],[247.539,7.942,5.787]],
  ['The six lights',[[242.116,11.517],[241.42,19.57]],[245.158,23.641,5.652]],
  ['Champ and A. Agius',[[243.95,28.14]],[239.302,28.527,2.23]],
  ['Blanc du Nil',[[241.66,31.88]],[245.195,33.165,3.333]],
  ['MUY Collection',[[243.13,33.74]],[239.365,34.792,3.094]],
  ['Palazzo Rosaria',[[242.277,38.447]],[245.206,36.893,4.61]],
  ['Evergreen',[[244.33,42.18],[243.03,47.34]],[239.797,47.577,3.182]],
  ['GB Jewellers',[[241.818,49.301]],[245.232,44.386,2.584]],
  ['St Zachary Street',[[242.65,54.377],[241.36,59.54]],[250.248,56.69,5.012]],
  ['Gambrinus',[[241.28,62.79]],[245.45,62.809,3.488]],
  ['Swiss Watch Club',[[243.24,64.48]],[240.184,64.068,2.326]],
  ['Kirpo',[[242.056,67.177]],[245.564,66.02,5.927]],
  ['The stationer',[[241.35,73.28]],[245.812,76.015,3.543]],
  ['J. Agius & Bros',[[242.06,80.639]],[245.909,79.321,4.143]],
  ['The sealed doorway',[[242.123,90.234],[242.353,94.441]],[246.178,94.713,3.984]],
  ['The paired pilasters',[[242.534,103.806]],[246.304,105.755,7.931]],
  ['Church of St James',[[242.058,109.352],[241.931,114.701]],[254.877,107.229,7.585]]
],colliders)

export const zacharyWalk=colliders=>walk([
  ['Capri Caffè',[[162.958,53.96]],[168.566,56.187,3.113]],
  ['South Street',[[165.943,60.822],[171.862,60.965]],[175.076,59.087,2.731]],
  ['HUGO',[[177.361,61.61]],[178.326,58.937,3.177]],
  ['Next',[[184.156,60.908]],[188.678,58.932,4.809]],
  ['The museum screen',[[188.077,60.142]],[189.855,66.274,6.208]],
  ['The goldsmith',[[195.421,61.241]],[197.294,58.492,3.137]],
  ['The Swiss flag',[[201.65,59.135]],[204.992,62.328,6.151]],
  ['The projecting signs',[[211.273,60.855]],[216.227,57.566,3.638]],
  ['The iron balconies',[[222.667,59.116]],[226.319,61.574,5.152]],
  ['The watch window',[[232.03,57.86]],[235.149,61.407,2.612]],
  ['Melita Street',[[240.721,58.62]],[245.439,61.182,4.778]],
  ['Darmanin',[[247.71,59.551],[251.419,59.817]],[253.179,56.733,3.042]],
  ['The carved head',[[260.096,59.337],[266.895,59.997]],[267.842,57.982,3.774]],
  ['Reno’s',[[272.416,57.743]],[273.41,60.628,3.343]],
  ['Coliseum',[[277.852,59.581],[280.19,59.807]],[279.954,56.74,3.324]],
  ['Challenger',[[284.648,59.325]],[285.634,56.747,3.036]],
  ['The consular entrance',[[288.616,57.796]],[290.577,60.606,3.472]],
  ['The green galleries',[[293.852,59.661]],[294.097,56.765,6.43]],
  ['The stone balustrades',[[302,57.44],[311.147,57.661]],[313.242,60.532,6.273]],
  ['The three arches',[[318.946,58.928],[323.395,60.328]],[318.214,53.577,6.631]],
  ['The café terraces',[[327.332,60.592]],[331.4,58.986,2.063]],
  ['Enrico Mizzi',[[330.163,60.865],[333.617,59.299]],[330.58,58.9,2.38]],
  ['St John’s Co-Cathedral',[[338.433,58.958],[344.7,55.7]],[362.18,57.873,9.823]]
],colliders)


export const johnArcadesWalk=colliders=>walk([
  ['The watch displays',[[343.65,2.4]],[337.328,7.958,3.747]],
  ['The return windows',[[344.625,11.873]],[340.77,14.06,2.899]],
  ['Honest Pharmacy',[[345.47,22.74]],[340.81,24.797,2.398]],
  ['The stone balconies',[[346.3,40.49]],[340.866,32.545,7.947]],
  ['British Shoe Store',[[343.048,47.046]],[338.73,44.076,2.735]],
  ['St John’s Square',[[344.092,55.683],[344.78,58.94]],[330.58,58.9,2.487]],
  ['The cathedral steps',[[344.705,64.478]],[362.194,57.859,6.282]],
  ['Valletta Glass',[[342.99,73.203]],[339.366,76.916,2.335]],
  ['The display window',[[343.01,84.3]],[339.29,81.19,2.213]],
  ['The last arcade',[[344.54,98.52]],[339.078,91.697,4.818]],
  ['Merchants Street',[[344.62,105.61]],[349.532,111.085,4.162]]
],colliders)

// From the foot of Melita on Strait Street towards the Republic Street
// crossing. The final step is the starting position of the St James walk.
export const melitaRiseWalk=colliders=>walk([
  ['The corner niche',[[242.52,-60.37]],[238.204,-56.509,3.83]],
  ['The pharmacy corner',[[242.296,-54.623]],[238.01,-54.651,4.112]],
  ['The high transom',[[241.784,-51.61]],[247.344,-50.247,3.085]],
  ['The bowed window',[[243.824,-48.72]],[237.894,-49.207,6.911]],
  ['Number 138',[[242.187,-44.053]],[247.48,-42.901,3.064]],
  ['The pointed doorway',[[242.555,-37.651]],[247.641,-36.209,3.195]],
  ['Number 141',[[243.435,-30.669]],[247.796,-29.797,3.284]],
  ['The optician',[[242.83,-21.486]],[248.012,-20.612,3.103]],
  ['St Francis Cafeteria',[[243.237,-12.531]],[248.071,-11.169,2.918]],
  ['Epic',[[243.166,-6.695]],[248.013,-6.411,2.11]],
  ['Tiffany’s',[[242.306,-1.013],[241.87,2.46]],[247.539,7.942,5.787]]
],colliders)

// From the end of the Republic Street walk into Melita's flatter block.
// Step back at the bend to see the long gallery turn over the pavement.
export const melitaPaulWalk=colliders=>walk([
  ['Church of St James',[[241.931,114.701]],[248.987,111.651,4.71]],
  ['Clarks',[[243.519,116.958]],[248.146,119.12,2.873]],
  ['The lottery entrance',[[245.371,122.86],[245.921,127.61]],[241.205,128.065,4.523]],
  ['Number 169',[[244.943,132.485],[243.06,136.87]],[248.752,137.972,3.902]],
  ['Palazzo Melita',[[244.982,140.219]],[241.055,141.338,5.824]],
  ['The red shutter',[[244.248,143.283]],[249.055,145.992,2.512]],
  ['Ċekċik',[[245.623,146.849]],[241.144,146.166,2.869]],
  ['China Cultural Centre',[[244.137,150.783],[243.998,155.631]],[249.196,152.421,5.319]],
  ['Chocolate District',[[245.375,160.896],[245.127,164.681]],[241.061,164.86,1.413]],
  ['The corner gallery',[[245.115,169.292],[244.561,173.983]],[249.115,167.58,9.179]],
  ['The curved hoods',[[240.04,174.606],[234.198,175.282]],[229.708,169.957,3.865]],
  ['The stacked galleries',[[228.766,175.982],[222.18,176.196]],[222.412,170.771,8.623]],
  ['Canberra House',[[216.488,175.422],[211.943,175.049]],[211.798,169.8,4.794]]
],colliders)

// Resume at the corner with the mitred gallery. Stay in the open lane
// beside the stepped footway and turn at the brasserie above the 142 steps.
export const melitaDescentWalk=colliders=>walk([
  ['The corner gallery',[[243.58,172.77]],[249.115,167.58,9.179]],
  ['The yellow gallery',[[245.04,177.423],[245.147,182.468]],[249.139,187.69,5.885]],
  ['The two brown cases',[[246.37,186.816]],[241.865,190.137,8.492]],
  ['St Paul at 181',[[244.595,191.119]],[249.685,190.783,5.552]],
  ['Volunteer Centre',[[244.061,193.896]],[249.673,190.736,2.223]],
  ['The red gallery',[[246.066,197.262]],[241.962,197.453,6.454]],
  ['The high green balcony',[[246.039,200.852]],[241.722,201.108,8.186]],
  ['Number 184',[[244.023,203.639]],[248.521,199.718,5.392]],
  ['Number 187',[[243.773,207.483]],[248.271,205.317,4.473]],
  ['Sally Port Suites',[[244.216,210.951],[244.32,213.779]],[248.264,214.904,2.401]],
  ['The Bagel Hole',[[245.508,217.996]],[248.599,217.811,1.458]],
  ['The blue galleries',[[243.592,222.851]],[247.348,217.183,6.871]],
  ['Casa Asti',[[244.918,226.88],[249.13,228.31]],[253.428,224.935,2.355]]
],colliders)

// The end of the St Ursula walk is the start of the last block of
// Melita. Pass between the kerbs, then turn right to climb to Lascaris.
export const melitaBatteryWalk=colliders=>walk([
  ['Casa Asti',[[249.13,228.31]],[253.428,224.935,2.355]],
  ['The corner galleries',[[245.15,227.741]],[236.511,229.401,7.096]],
  ['Dun Karm Decelis',[[244.702,231.277]],[247.941,232.435,1.887]],
  ['Number 195',[[244.464,234.451]],[248.276,233.973,2.434]],
  ['The arched entrance',[[245.373,237.165]],[242.172,236.75,2.36]],
  ['The paired guards',[[245.627,242.976]],[242.332,244.277,4.633]],
  ['The last doorway',[[245.113,247.599]],[242.072,248.628,2.232]],
  ['Triq Melita',[[245.18,251.535]],[242.169,251.871,3.03]],
  ['The drying line',[[244.213,256.384]],[240.137,255.213,5.84]],
  ['The green galleries',[[239.901,257.602]],[228.422,256.844,8.23]],
  ['V60',[[236.553,258.179]],[232.986,261.413,2.432]],
  ['The arch at 61A',[[232.573,258.851]],[229.896,261.824,2.189]],
  ['The passage to 62',[[228.991,259.934]],[225.149,262.198,1.68]],
  ['Harbour Heights',[[223.51,260.873],[219.666,261.919]],[217.14,263.58,2.432]],
  ['Lascaris steps',[[212.846,262.503],[211.88,268.63]],[214.8,253.875,5.281]]
],colliders)

// Climb the flights towards the garden, on the town side of the middle
// post. The two groups of doors share a landing across the width of the
// street. Give the player time to look over the rail before turning uphill.
export const batteryStepsWalk=colliders=>walk([
  ['Ivory galleries',[[298.38,253.15]],[303.827,246.846,8.194]],
  ['The cobalt case',[[295.746,251.913]],[295.995,246.8,7.327]],
  ['The hinged sash',[[292.06,249.06]],[287.883,246.5,7.236]],
  ['The lower landing',[[286.919,250.318],[283.254,251.259]],[281.605,252.557,.065]],
  ['The handrail',[[279.762,251.173]],[275.873,255.112,.964]],
  ['The green door at 51',[[275.859,251.416],[272.219,251.929]],[269.694,256.177,1.804]],
  ['The two grey doors',[[269.761,252.287]],[267.077,256.672,1.876]],
  ['Number 54',[[265.297,253.848]],[262.443,257.426,2.013]],
  ['Battery House',[[263.418,253.856]],[262.204,249.779,3.161]],
  ['The five-light gallery',[[260.204,253.688]],[259.438,250.719,7.535]],
  ['The green corner',[[257.531,254.758]],[252.175,250.996,2.747]],
  ['The garden arches',[[254.7,255.6]],[198.693,260.865,1.566]],
  ['The three posts',[[250.721,254.648]],[247.96,256.346,.936]],
  ['Melita Street',[[247.898,255.032],[245.276,254.688]],[242.182,251.877,3.04]]
],colliders)


// Descend the whole block between the parked cars and the stone steps.
// Finish beyond the pedestal so the cross and halo separate from the wall.
export const paulMelitaWalk=colliders=>walk([
  ["Dimitri",[[245.69,171.69]],[253.847,177.671,2.785]],
  ["Kir Royal Café",[[253.44,172.294]],[261.26,177.32,2.175]],
  ["Hypnos",[[261.228,172.301]],[267.502,176.76,3.416]],
  ["Allied House",[[267.4,172.281]],[272.466,177.18,5.819]],
  ["Dolceria Micallef",[[272.44,172.893]],[276.948,166.531,3.49]],
  ["The red pair",[[278.314,172.756]],[282.309,166.271,6.941]],
  ["Bluwash",[[282.971,171.894]],[286.067,176.588,2.696]],
  ["Azzopardi Bros.",[[286.974,172.471]],[289.57,166.402,3.563]],
  ["The dark gallery",[[292.484,172.693]],[294.875,166.781,7.821]],
  ["Palazzo San Pawl",[[298.085,171.081]],[301.217,176.168,4.065]],
  ["Bonnici’s Press",[[303.64,171.487]],[308.883,166.008,6.633]],
  ["Palazzo Prince d’Orange",[[309.081,170.409]],[312.364,175.87,5.792]],
  ["The bare landings",[[313.166,171.251]],[314.311,166.116,6.818]],
  ["Excel Homes",[[317.844,171.876]],[319.224,165.283,3.538]],
  ["The twin arches",[[322.511,171.516]],[324.69,165.581,11.623]],
  ["Mettelina",[[328.884,170.764]],[332.028,164.993,2.632]],
  ["The Masters",[[334.91,169.92]],[338.348,174.536,2.194]],
  ["The blue galleries",[[340.066,169.624]],[338.536,174.148,6.581]],
  ["St John Street",[[343.52,169.004],[345.82,170.293]],[342.468,174.927,3.653]]
],colliders)

// Start just past the preceding walk’s final landing. Use the through lane
// between the north parking strip and the south thresholds, then cross
// only beyond the last parked car. The market walk starts at MEME.
export const paulJohnWalk=colliders=>walk([
  ["The Gang stop",[[346.044,170.425]],[347.851,167.031,5.66]],
  ["L-Arka",[[348.384,170.946]],[349.143,173.857,3.098]],
  ["Salvu Caruana",[[352.705,171.006]],[356.544,166.83,3.851]],
  ["Theuma House",[[356.669,171.138]],[358.183,173.857,5.724]],
  ["The olive gallery",[[362.067,171.207]],[368.33,166.788,6.904]],
  ["Joseph Galea",[[366.985,170.982]],[371.394,173.345,5.84]],
  ["Meliton Place",[[372.995,171.141]],[379.666,166.48,5.132]],
  ["Portelli",[[377.681,170.879]],[384.426,173.244,2.619]],
  ["The navy door",[[382.39,170.49]],[384.092,166.368,2.965]],
  ["The frame maker",[[386.751,170.698]],[390.711,173.159,2.643]],
  ["Francis Meli",[[391.745,170.62]],[396.77,166.056,3.177]],
  ["The Franciscan doorway",[[395.917,170.455]],[398.162,173.098,3.054]],
  ["66 Saint Paul’s",[[400.517,170.394]],[404.244,166.182,5.876]],
  ["Camilleri’s Store",[[403.294,170.108]],[405.102,173.191,3.661]],
  ["Number 69",[[409.066,170.164]],[415.157,165.653,4.912]],
  ["The blue boards",[[416.589,169.772]],[421.926,172.738,4.935]],
  ["John the Baptist",[[421.19,169.945]],[427.307,165.65,3.822]],
  ["The two statues",[[428.861,170.477]],[431.318,165.739,3.483]],
  ["Number 74",[[434.002,169.617]],[441.372,165.89,8.582]],
  ["Saulus",[[437.355,168.903]],[432.988,172.325,2.658]],
  ["MEME",[[440.98,166.419]],[438.751,172.008,3.267]]
],colliders)

// The smooth dark strip runs through both pairs of posts. Follow it
// past the tables, then face the two statues from the St Paul landing.
export const luciaPaulWalk=colliders=>walk([
  ['The Merchants corner',[[428.627,110.27],[428.491,111.815]],[431.1,114.5,8.313]],
  ['Cadena',[[428.51,113.399]],[423.601,113.977,3.338]],
  ['The two Granos',[[428.498,114.924],[428.544,116.352]],[426.037,118.567,2.959]],
  ['Azzopardi’s',[[428.569,119.13]],[431.156,121.122,3.012]],
  ['Marquis de Vissac',[[428.624,121.977]],[431.18,124.304,3.225]],
  ['Piadina Caffè',[[428.656,124.569]],[426.163,125.76,2.489]],
  ['Roll & Chill',[[428.688,126.378]],[431.207,128.225,2.338]],
  ['The pale galleries',[[428.706,130.117]],[426.496,135.544,6.934]],
  ['The carved shield',[[428.789,133.748]],[430.72,136.896,4.589]],
  ['The sacristy',[[428.851,136.804]],[431.404,136.896,2.209]],
  ['Lucente',[[428.874,138.87]],[426.473,137.032,2.624]],
  ['Cheers Wine & More',[[428.914,141.81]],[426.632,142.3,2.316]],
  ['The carved case',[[428.99,145.276]],[426.727,144.513,8.988]],
  ['Sunday in Scotland',[[429.055,149.845]],[431.393,151.644,2.558]],
  ['The burgundy gallery',[[429.115,152.018]],[426.797,151.841,5.67]],
  ['The chocolate counter',[[429.134,154.333]],[431.752,155.944,1.391]],
  ['The bowed rail',[[429.164,156.892]],[426.891,155.061,6.688]],
  ['The orange shutters',[[429.205,160.316]],[431.492,163.117,2.689]],
  ['The two bollards',[[429.311,164.736]],[429.427,176,1.784]],
  ['St Paul Street',[[429.329,166.671],[428.855,170.817]],[427.236,165.549,3.458]]
],colliders)
