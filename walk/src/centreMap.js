// City-centre shells share their coordinates with collision and plan view.
// The front cornices bridge the small steps at doorways recorded in OSM.
// © OpenStreetMap contributors, 16 December 2026, ODbL 1.0.
export const PALACE=4434917,GUARD=261426833,LIBRARY=339474207,MARKET=31232775
export const CASINO=391539982,REGINA=404358696

export const CASA=33506558,MESSINA=261427487,MONASTERY=298475103,CHURCH=139435695,TOYS=298475108
// Set back the law courts behind the much closer Savoy shop windows.
// The DSM roof edge and the two corners visible in the square panorama
// give the line of the recessed wall behind the six freestanding columns.
export const COURTS=141054675
export function courtFront(ring){
  return [ring[0],ring[1],[377.84,-3.28],[377.84,-13.33],[422.86,-13.1],ring[3]]
}
// In the square the mapped octagon follows the canvas. The wooden
// counter and its glazed cases occupy only the centre of that area.
export const newsstandCentre=[350.2,9.8]
export const newsstandId=436540217
export function exterior(id,ring){
  if(id===newsstandId)return Array.from({length:8},(_,i)=>{
    const a=Math.PI/8-.081-i*Math.PI/4
    return [newsstandCentre[0]+1.375*Math.sin(a),newsstandCentre[1]+1.375*Math.cos(a)]
  })
  // Close the courtyards to the street. One edge joins the Casa to its
  // uphill neighbours. Both the map and the building share this outline.
  if(id===MESSINA)return [...ring.slice(0,4),[738.27,1.89]]
  if(id===MONASTERY)return [[683.21,-31.69],ring[1],ring[2],ring[3],ring[4],[689.22,-31.57]]
  if(id===PALACE)return ring.slice(0,4)
  if(id===GUARD)return [ring[0],ring[1],ring[4],ring[5]]
  // Way 154334060 passes beneath the Bibliotheca. Keep the ground-floor
  // wall in line with the northern kerb of Treasury Street at both ends.
  if(id===LIBRARY)return [ring[0],[472.35,53.32],[508.71,53.69],ring.at(-1)]
  if(id===REGINA)return [...ring,[472.13,45.09]]
  return ring
}
export const libraryRear=[[472.31,56.41],[472.52,66.3],[509.09,65.79],[508.96,56.79]]
export const libraryPassage=[[472.35,53.32],[472.31,56.41],[508.96,56.79],[508.71,53.69]]
