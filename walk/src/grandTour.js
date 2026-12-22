import {along,dist,route,squarePath,squareExit} from './route.js'

// Surveyed turns and clearances in the same local metres as circuit.js.
// Each leg ends where the landmark is in view. The aim height is measured
// from the ground at the subject, even on the descent to the harbour.
const path=[],stops=[]
function point({x,z}){
  const previous=path.at(-1)
  path.push({x,z,d:previous?previous.d+dist(previous,{x,z}):0})
}
function stage(title,aim,note,leg=[]){
  for(const [x,z] of leg)point({x,z})
  stops.push({title,aim,note,d:path.at(-1).d})
}
function original(from,to){
  for(const p of route)if(p.d>from&&p.d<to)point(p)
  point(along(to))
}

// Follow the original bridge and theatre approach. Stay on Republic at
// South Street, then turn towards the cathedral through the shopping lanes.
point(along(0))
stage('City Gate',[36,.85,6.12],
  'Two tall steel blades mark the eight-metre opening cut through the bastions.')
original(0,80)
stage('Parliament House',[88.16,17.68,5.63],
  'The gap between Parliament’s two limestone wings reveals the older walls of St James Cavalier.')
original(80,120)
stage('Royal Opera House',[139.1,11.22,7.15],
  'An open-air theatre occupies the remains of the opera house bombed in 1942.')
original(120,route[6].d)
stage('St Barbara’s Church',[207.56,8.15,6.03],
  'Two long memorial panels flank the doorway beneath the gilded statue.',[
    [178,1.7],[198,.26],[204.7,-.42]
  ])
stage('St Zachary Street',[313.24,60.53,6.27],
  'Limestone balustrades line both sides of the lane as it opens into St John’s Square.',[
    [225.68,.79],[236.6,2.32],[239.32,4.56],[241.31,8.46],
    [242,25],[242,54.44],[243.93,58.87],[250,59.71],[270,59.34],[297.28,59.39]
  ])
stage('St John’s Co-Cathedral',[362.18,57.87,13.15],
  'The clocks sit at different heights beneath the twin belfries.',[
    [311,58.44],[320.1,59.1],[328.82,60.615]
  ])
stage('Courts of Justice',[400.41,-10.34,8.22],
  'Six Ionic columns stand in front of three arched entrances.',[
    [335,59.99],[343.23,58.97],[345.61,56.94],[346.3,40.49],[346.98,21.32],
    [347.34,16.21],[348.18,14.52],[350.96,13.68],[352.42,12.8],
    [354.39,9.34],[354,6],[355.42,4.13],[360.36,1.05],[381.07,1.46],[395.25,3.49]
  ])

// Cross beneath the arcade. The small curve at the far end of the café
// aisle skirts the statue before the passage beside the library.
stage('National Library',[489.77,45,5.09],
  'The vaulted passage beside the library links it to the palace across Old Theatre Street.',[
    [412,1.08],[425.33,2.42],[428.83,8.04],[434.21,8.89],[466.75,7.85],
    [473.94,7.33],[481.25,4.04],[485.61,4.39],[487.71,5.89],[488.4,8.61],
    [488.36,18],[485.03,22.31],[484.81,29.86],[485.43,30.68],[486.83,31.3],
    [487.46,34.98],[488.23,36.68],[490.02,37.4]
  ])
stage('St George’s Square',[555.3,-15.84,1.43],
  'Water jets rise in waves from a fountain set flush with the paving.',[
    [499,38.54],[506,40],[508.36,39.64],[509.32,38.12],[509.58,22.19],
    [509.54,16.48],[511,7],[512.9,2.01],[514.09,-2.61],[515.82,-4.34],
    [520,-5],[525.7,-9.62]
  ])
stage('Main Guard',[556,-35,5.64],
  'A fountain stands at each end of the long façade behind the portico.',[
    [538,-18.8],[545.2,-23.27],[552.85,-23.94]
  ])
stage('Grandmaster’s Palace',[569,4,6.73],
  'Two entrances interrupt the rows of shuttered windows facing the square.',[
    [560.74,-24.82],[567.87,-21.46]
  ])
stage('Sette Giugno',[590.38,-17.22,3.37],
  'One bronze figure reaches beyond the plinth beside a folded standard.',[
    [575.7,-16.75],[580.35,-15.82],[583.24,-15.97],[585.31,-16.36]
  ])

// The joins on lower Republic Street stay clear of the parked vehicles
// and shop cases. Take the inner side of the ditch at St Elmo Square.
stage('Messina Palace',[684.61,2.12,6.47],
  'A curve of pale stone brackets follows the green timber gallery around the corner.',[
    [586.79,-15.6],[591.6,-9.58],[598.08,-4.6],[605.04,-1.59],[623.1,-1.88],
    [649,-1.73],[677.92,-2.52]
  ])
stage('Casa Rocca Piccola',[722.43,2.02,4.95],
  'The hanging sign bears the family arms beside a pair of dark timber galleries.',[
    [697.9,-1.2],[716.3,-2.97]
  ])
stage('Ġugar',[786.02,1.54,2.28],
  'Two door leaves covered with stickers open beneath the red arch.',[
    [730,-1.31],[742.4,-1.42],[752.23,-2.62],[776.79,-2.56],[781.04,-2.69]
  ])
stage('Green corner galleries',[913.74,-7.92,7.61],
  'Three long bands of green timber wrap around the corner above a shorter balcony.',[
    [798.11,-2.54],[826.31,-1.55],[856,-2.98],[896.03,-4.34],[904.36,-1.04]
  ])
stage('Fort St Elmo',[1069.52,39.89,3.21],
  'The narrow entrance bridge spans a ditch cut into the rock.',[
    [916.24,-4.87],[935.58,-5.41],[952.1,-6.06],[961.1,-6.44],[963.87,-5.81],
    [965.73,-3.88],[977.3,28.85],[992.74,32.97],[1011,37],[1029,46.6],
    [1042,41.69],[1051,40.61],[1059.52,39.97]
  ])

// The fort is a dead end. Turn on the bridge and leave along its other
// rail, taking Mediterranean Street instead of retracing Republic Street.
stage('Sacra Infermeria',[941,175.6,6.32],
  'A long balcony on stone corbels runs along the old hospital.',[
    [1062.18,39.79],[1062.53,39.91],[1062.71,40.19],[1062.63,40.52],
    [1062.39,40.73],[1062.05,40.8],[1051,41.65],[1044,42],[1042,42.58],
    [1029.45,48.25],[1009.94,62.21],[1002.05,90.05],[1003.4,97.68],
    [1013.75,131.45],[1007.48,141.77],[1000.93,149.31],[979.11,162.66],[962.36,173.876]
  ])
stage('Mediterranean Street',[761.07,299.44,11.16],
  'A recessed court interrupts the row of houses with projecting timber galleries.',[
    [955.04,177.26],[938.39,189.01],[882.31,235.25],[819.93,284.7],[807.15,296.56],
    [795.38,304.66],[775.62,305.77]
  ])
stage('Lower Barrakka Gardens',[732.2,338.82,5.36],
  'The monument to Sir Alexander Ball stands beyond the fountain on fluted columns.',[
    [757.12,305.2],[742.55,306.8],[721.57,306.66],[704.63,305.79],
    [699.56,308.45],[699.12,314.07],[704.01,320.1],[706.09,326.34],[705.55,330.9]
  ])
stage('St Paul Shipwrecked',[682.92,297.32,4.32],
  'Jennings Falzon’s bronze stands on a limestone plinth above the railings.',[
    [704.6,333.45],[703.77,334.03],[702.56,333.96],[702.18,332.78],
    [703.4,322.09],[700,313],[698.68,308.08],[696.27,302.96],[694.02,301.72],
    [689.58,302.07],[687.68,301.58]
  ])
stage('St Roque',[682.12,215.79,4.43],
  'A dog accompanies St Roque as he holds a pilgrim’s staff at the turn into St Ursula Street.',[
    [687.24,296.88],[686.76,286.1],[684.55,279.64],[685.11,268.42],
    [685.72,261.06],[685.4,257.42],[686.21,239.98],[686.12,222.91]
  ])

// Climb past the old university, then follow Merchants Street uphill.
stage('Jesuits’ Church',[625.91,112.2,8.66],
  'Deeply carved letters form the IHS monogram above the main entrance.',[
    [685.45,215.4],[684.67,207.59],[685.37,172.67],[684.12,165.94],
    [683.63,133.96],[683.66,116.97],[682.51,109.78],[678.45,106.69],
    [650.58,104.72],[630.81,104.38]
  ])
stage('Valletta Food Market',[536,124,6.16],
  'Eight round arches and two narrower openings face Merchants Street.',[
    [620.45,104.11],[598.9,107.94],[566.51,108.36],[538.7,106.35]
  ])
stage('Palazzo Lucia',[432.46,114.42,12.45],
  'The burgundy gallery turns the corner above the former Jasons and Azzopardi’s shops.',[
    [513.66,107.83],[501.2,108],[441.27,108.76]
  ])
stage('Castellania',[302.33,113.87,6.55],
  'Justice and Truth stand above the pale marble entrance to the former law courts.',[
    [424.32,108.92],[404.2,109],[352.7,110],[343.28,109.88],[307.61,108.31]
  ])
stage('Auberge d’Italie',[215,106,5.3],
  'Carved trophies surround the bust of Grand Master Carafa above the diamond-panelled doors.',[
    [272,110.78],[246,110.57],[221.38,114.47]
  ])
stage('Castille Square',[152.45,144.3,10.01],
  'The auberge once housed knights from Castile, León and Portugal.',[
    [203,113],[188,112],[154.8,111.7],[143.93,120.57],[123.15,135.1],
    [116.25,137.99],[114.27,139.73],[113.61,141.36],[114,142.7]
  ])

// Keep the existing sweep around the basin and the exact final approach
// through the garden arches, ending at the original salute viewpoint.
for(const p of squarePath.slice(1))point(p)
original(squareExit,434)
stage('Upper Barrakka Gardens',[178.91,274.41,2.38],
  'Once a retreat for the Italian knights, the gardens opened to the public in 1800.')
original(434,route.at(-1).d)
stage('Grand Harbour',[184.0735,318.7214,3.03],
  'The Saluting Battery below the terrace marks noon with a single gun.')

export const grandTour={path,stops}
