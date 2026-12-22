# Battery Street, seaward row

The three frontages in `walk/src/batteryRow.js` are on the downhill run east of Melita Street. [The door and stair photographs](battery-at-melita.md) supersede the earlier interpretation of the ground floor. The higher windows are less well documented.

## Location and levels

The [Battery Street centreline](https://www.openstreetmap.org/way/699410939) runs about 3.3–3.9 m in front of the recovered edges. Each edge 0 faces northwest across the street. Its local horizontal coordinate increases **uphill**. Edge 2 faces [Triq Sant’Anton](https://www.openstreetmap.org/way/339465235) and retains the existing treatment.

| Footprint, west to east | Frontage | Local entrance centres in metres | Front cornice in game metres |
| --- | ---: | --- | ---: |
| [1224769961](https://www.openstreetmap.org/way/1224769961) | 10.43 m | 1.08, 2.47, 6.32 | 8.12 |
| [1224769962](https://www.openstreetmap.org/way/1224769962) | 9.25 m | 4.584, 8.21 | 7.44 |
| [1224769963](https://www.openstreetmap.org/way/1224769963) | 7.69 m | Blind wall by the handrail | 4.45 |

The footprint widths come from OpenStreetMap contributors via Geofabrik, ODbL. The 2018 Planning Authority Malta surface model (CC BY 4.0) gives predominantly 50–51 m on the upper two roofs and 47 m on the lowest, sampled 5–9 m from the street centreline. The taller return near the west boundary may include the neighbour. The three cornices follow this change, with a small step allowed between the first two houses. They are level within each frontage. Thresholds and pipes follow the runtime pavement.

## Street profile

The [Planning Authority’s 2018 Digital Terrain Model](https://portal.data.gov.mt/dataset/digital-terrain-model-2018/resource/ae75c703-caff-4d98-bb7e-e71e598ac706) is adapted under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Use the [peninsula coverage request](peninsula.md) and sample the terrain layer along the mapped carriageway. The downloaded 1 m grid stores whole-number levels. A 3 × 3 median at each of 97 stations, spaced every 0.5 m in local x from 244 to 292, gives a fitted fall of 0.1786 m per metre of x. The stations overlap and do not imply sub-metre survey accuracy. After the 42.6 m City Gate datum adjustment, mean absolute residual to the straight fit was 0.25 m.

The earlier game profile put the [Melita junction](https://www.openstreetmap.org/way/983293662) at +2.70 m and the [start of the steps](https://www.openstreetmap.org/way/699410938) at −13.97 m. The terrain fit puts those points near −3.33 m and −11.66 m. The earlier continuous asphalt fit gave way to [three flights and two landings](battery-steps.md). The 17.7% mean grade now includes the short paved approach. The step noses and landings run across the actual street diagonal. The western façade gained a mezzanine row and the low eastern gallery now has clear space above the arched entrance.

## The upper landing and the 142 St Ursula steps

The earlier Melita approach started at +4.98 m. An independent check of [way 699411791](https://www.openstreetmap.org/way/699411791) found the mapped 142 steps, with the street running from (244.88, 227.68) to (347.88, 225.60) in the game frame. Before correction the ground dropped up to 1.5 m across the pavement. The old graphic used 289 boxes along a slope. The updated profile starts near +1.8 m at Melita, drops about 0.182 m per metre eastward, then eases into the existing hotel landing. The two known [Casa Asti fronts](casa-asti.md) and [opposite houses](ursula-west.md) use the new levels. On Melita the short approach peaks at about 23% grade. It meets the Battery Street profile above without the steep drop from the old upper threshold.

The [tread geometry](../walk/src/streetStudies.js) uses an estimated regular spacing between the crossings. The stone wear, arrises and risers use separate strips of the [31 January 2025 photograph](https://commons.wikimedia.org/wiki/File:Valletta_schody_Triq_Sant%27_Ursola.jpg) by Andrzej Otrębski. Compare the [October 2023 view](https://commons.wikimedia.org/wiki/File:Valletta_(70327).jpg) by Rhododendrites. Both look uphill from the Grand Harbour Hotel. The phone or desktop camera follows the smoothed grade to keep the view steady. Beyond the three Battery Street houses the start of way 699410938 remains a graded surface. The count of 142 belongs only to St Ursula.

Open `?walk=st-ursula` for a 177.34 m walk with ten checkpoints from the Grand Harbour Hotel to the Battery Street galleries via Melita.

## Photographic evidence and limits

- [Buildings of Malta, Triq il-Batterija](https://www.buildingsofmalta.com/valletta-triq-ilbatterija). VAL 135+136 and 137+138 from January 2016 and VAL 1096+1097 and 1098 from October 2019 show narrow fanlights, projecting wood cases, long iron rails, groups of rectangular doorways and small pediments. The photographed corner has a raised walkway with circular openings below it. Its position and downhill direction do not establish a match to these three lots, so the reconstruction omits the walkway, number tiles and names. The photographs informed the geometry only.
- Andrzej Otrębski, 31 January 2025, [street perspective](https://commons.wikimedia.org/wiki/File:Valletta_kamienice_Triq_il-Batterija_1.jpg) and [blue gallery](https://commons.wikimedia.org/wiki/File:Valletta_kamienice_Triq_il-Batterija_2.jpg), CC BY-SA 4.0. The long view shows a line of balconies against trees and parked vehicles. The closer view supplies a timber and glazing sample from the already credited `ba-blue` material. The photographed elevation itself cannot be tied to these three footprints. The positions of the five entrances now follow the operator's exterior views. The upper finishes remain interpretive.
- A [nearby Commons geotag](https://commons.wikimedia.org/wiki/File:Valletta_backstreet_-_panoramio.jpg) looked promising, but the sign reads Midland Guest House. The [establishments list, page 34](https://parlament.mt/media/52012/2167.pdf#page=34) identifies that business at 255 St Ursula Street. I excluded that façade.

## Integration and checks

The [shared street profile](../walk/src/batteryGrade.js) fades into the surrounding terrain within x = 213–349, z = 184–274. The [street elevations](../walk/src/batteryRow.js) adapt each door to its own threshold. Three transverse lanes sampled at all 142 steps were open. Full-scene tests check the risers, the central Battery Street descent and the connecting Melita gradient. The original façade check used five entrance sightlines and 558 positions along the three Battery Street walking tracks. Downhill and uphill views are available from `?view=battery-street` and `?view=battery-street&near=1`.
