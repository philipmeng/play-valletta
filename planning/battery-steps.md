# From St Ursula to Battery Street

At Casa Asti, walk downhill on Melita. The ironwork and marble inscription at number 195 are on the left. At the bottom of Melita, the street turns right towards Upper Barrakka and left down the Battery steps. Those two arms meet at the three black posts. All three streets are open to free walking.

| In the city map | Link | Distance | Stops |
| --- | --- | ---: | ---: |
| Casa Asti to the Lascaris steps | `?walk=melita-battery` | 71.23 m | 15 |
| Up the Battery steps to Melita | `?walk=battery-steps` | 55.46 m | 14 |

The first begins at the end of [the walk from St Paul](melita-battery-survey.md). The second starts beneath the stacks of ivory balconies and ends facing the Melita tile. The [map](../walk/src/explore.js) has 23 additional entries, each with a second camera and access to the photo album. When the album photograph is of a neighbouring building, the place note explains the relationship and provides links to the more specific photographs.

## Why the road changes to steps

The centreline of [way 699410939](https://www.openstreetmap.org/way/699410939) passes through the Melita junction and on to the bend by the old British Hotel. Its asphalt tag previously left a sloping vehicle road all the way down. The following views establish a pedestrian street east of the posts.

* [September 2017, looking up](https://brunch.co.kr/@yjungin23/40). The three posts stand across the street. Cars park beyond them, uphill of the junction. Compare the tile, drying line and stacked balcony supports with [the corner apartment view](https://hotels-in-malta.com/data/Photos/1920x1080w/4125/412559/412559217/Melita-Corner-Apartment-Valletta-Exterior.JPEG).
* [The view from Battery House](https://hotels-in-malta.com/data/Photos/1200x675/17364/1736477/1736477420/Battery-House-Hotel-Valletta-Exterior.JPEG) connects the upper flight to that same junction. The arch, tree, panelled timber room and lower iron balcony appear in the same order. The photograph has no confirmed date.
* [The landing at 51–53](https://nobelmantrich.com/savy/wp-content/uploads/2023/03/00-52-Battery-Vall-2-IMG_20220306_112117-1.webp) and [the view downhill](https://nobelmantrich.com/savy/wp-content/uploads/2023/03/00-Battery-Str-down-1-IMG_20220306_142336.webp) carry 6 March 2022 in the filenames. They put the three numbered doors, round arch and white streetlamp in sequence.
* [Looking uphill from the iron cover](https://nobelmantrich.com/savy/wp-content/uploads/2023/03/00-Battery-Str-Up-3-Sun-.webp) resolves the middle flight, the blank wall below its three high windows, the handrail and three separate tubs. The 2023 archive path is an upload date. [Eve Andersson’s night view, 28 November 2009](https://www.eveandersson.com/photo-display/large/malta/valletta-battery-st-night.html), extends the view across the lower flight.

## Street profile

Local metres run east along the grid from City Gate. A station in the table is the x coordinate where a line across the stairs intersects the street axis. The stair edges meet the actual walls. The road falls 6.65 m in the local z direction for every 46.65 m along x. The [grade](../walk/src/batteryGrade.js) rotates the fall to keep each step level across the street. The [terrain](../walk/src/terrain.js) and [modelled stones](../walk/src/batterySteps.js) use the same profile. The 2018 Planning Authority terrain and surface models, CC BY 4.0, supply the overall levels. See [the input survey](peninsula.md) and [the original fit](battery-row.md). Mapping © OpenStreetMap contributors, ODbL 1.0.

| Section going downhill | Stations | Height relative to City Gate | Rises |
| --- | --- | --- | ---: |
| Upper flight | 248.19–266.42 | −4.05 to −7.79 m | 35 |
| Doors 51–53 | 266.42–269.94 | −7.79 to −7.85 m | 0 |
| Middle flight | 269.94–279.51 | −7.85 to −9.81 m | 17 |
| Iron cover | 279.51–283.30 | −9.81 to −9.87 m | 0 |
| Lower flight | 283.30–292.06 | −9.87 to −11.96 m | 16 |

The middle flight can be counted in the photograph. The two other counts, intermediate levels, individual slab widths, wear, tree, pots and exact position of the street furniture are fitted estimates. The game uses a smooth walking surface under the visible treads so the player can turn, jump and cross the stairs at speed. The east pavement of Melita ends before the west pavement. Its fall is distributed along the block to meet the upper step beside the green door.

## Building evidence

| Front | What the photos establish | Views |
| --- | --- | --- |
| [West side, including St Ursula](melita-lower-west.md) | Stacked rooms, a blue gallery and blind stonework at the lower corner. The four intervening doors on Melita have limited evidence. | `?view=ursula-west-end`, `?view=melita-guards` |
| [East side and 195](melita-lower-east.md) | The numbered arch, interlaced fanlight, four-bolt inscription and vent. Two doors around the corner share the raised porch. | `?view=decelis-tablet&near=1`, `?view=battery-house` |
| [Upper road](barrakka-west.md) | The blue gallery near Lascaris, stacked green cases, three shallow balconies and a drying line. Individual clothes and the lettering on the small sign cannot be resolved. | `?view=battery-laundry`, `?view=battery-tile` |
| [Seaward row](battery-at-melita.md) | Doors 51–54, the tall round arch, V60, the pair at 61A, lane to 62 and Harbour Heights. The spacing between well documented entrances remains approximate. | `?view=battery-three-doors`, `?view=battery-v-sixty`, `?view=battery-twin-arches` |
| [Hotel approach](battery-mid.md) | Three stacks of ivory galleries with opening lights, and the cobalt balcony. Ground floors are obscured in the long view. | `?view=battery-ivory`, `?view=battery-cobalt` |
| [Upper Barrakka](battery-arcade.md) | The two arches line up between the houses. Two tree crowns were adjusted to preserve the opening. | `?view=battery-arches` |

The [register](street-photo-sources.json) contains the original Commons credits, licences and checksums. Continentaleurope’s two 2015 photographs of the [door](https://commons.wikimedia.org/wiki/File:Valletta_(VLT)_10.jpg) and [plaque](https://commons.wikimedia.org/wiki/File:Valletta_(VLT)_11.jpg) are CC BY-SA 4.0. Frank Vincentz’s 2013 views of the [street tile](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_Melita_01_ies.jpg) and [ivory galleries](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_il-Batterija_%2B_Victoria_Gate_01_ies.jpg) are CC BY-SA 3.0. Each derived surface retains its source licence. The stair faces sample the already credited [Lascaris steps](https://commons.wikimedia.org/wiki/File:Malta,_2016-12-25-5.jpg), Alexey Komarov, CC BY-SA 4.0. The commercial exterior views are linked for comparison.

## Repeatable checks

The [route tests](../walk/tests/route.test.js) measure three positions on every tread, both sides of the posts, the two landings, the photographed surfaces, six points across the Decelis inscription and the sightline to the inner garden arch. Tests on the raised entrance use the common porch floor. The [navigation tests](../walk/tests/navigation.test.js) traverse the guides in both directions at 8×, including movement between frames.

The [current central frontage survey](central-frontages-2026-12-22-battery.tsv) has 193 stretches and 1,110 accessible bays left in the two general generators. This pass replaced seven stretches and 39 bays. The survey does not quantify the accuracy of custom façades, nor does it cover all the outer districts.

