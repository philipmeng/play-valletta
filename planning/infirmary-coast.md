# Mediterranean Street, the shore steps and the service lane

This study covers twenty elevations. The low buildings across Mediterranean Street are separate from the Great Ward and from Fort St Elmo’s gate. The original Conference Centre, Hospital Street and Merchants Street models keep their entrances, corners and roofs.

| Site | Modelled edges | Street evidence |
| --- | --- | --- |
| [Fort reception](https://www.openstreetmap.org/way/261426807) | 0–3 | [Heritage Malta, access statement for Fort St Elmo and the National War Museum](https://heritagemalta.mt/app/uploads/2022/10/Access-Statement-Fort-St-Elmo-and-the-National-War-Museum-nov-2025-FV-Proofread-UPDATED.pdf), November 2025 issue, pages 4–5. The low gable, paired green shutters, lower whitewash, recessed entrance, right-hand ramp, black rail and queue banners are visible. The desk and two white window frames are visible in the interior photograph. |
| [Café wing](https://www.openstreetmap.org/way/552448499) and [opposite wing](https://www.openstreetmap.org/way/552448498) | 0–3 on each | [Street entrance](https://www.free-city-guides.com/wp-content/uploads/2024/04/Valletta-Malta-Experience-Entrance.jpg) from [Free City Guides](https://www.free-city-guides.com/valletta/the-malta-experience-holy-infirmary/), April 2024 upload directory, shutter date unknown. Two capped stone posts, open spear gates, matching tall posters, terrace tables, long ivory blind, planters and a low block signed at the back of the court. |
| [The service yard](https://www.openstreetmap.org/way/261426825) | 0–4, 7 | Measured setbacks and roof breaks from the 2018 terrain and surface rasters. The projecting west end joins the green-door wall on Hospital Street. The service road opposite is [Triq il-Beatu Nazju Falzon](https://www.openstreetmap.org/way/139435683). |
| [Flats behind Merchants Street](https://www.openstreetmap.org/way/261426848) | 0–1 | The exposed ends and floor heights continue the adjacent studies in [hospital-lower.md](hospital-lower.md) and [camarata.md](camarata.md). [The 2017 view down Merchants Street](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Merchant%27s_Street_-_View_towards_St._Nicholas_Church.jpg) records the corresponding iron and glazed fronts. It shows the other side of this block. |

The [Malta Experience access statement](https://themaltaexperience.com/access-statement) puts the cafeteria first, opening onto the external terrace. [St Elmo Kitchen](https://stelmoskitchen.com/) identifies the restaurant. Its [view towards the Siege Bell](https://stelmoskitchen.com/wp-content/uploads/2023/11/Cafe-View-3.jpg) is in a November 2023 media directory and has no verified capture date. The attraction’s separate 25 steps and tunnel are below the terrace. The walk stops at the entrance and does not simulate this interior. Placement of the ATM follows [the mapped point](https://www.openstreetmap.org/node/7140825067) along the wall, with the housing kept shallow to preserve passage.

The 2025 document gives a publication date, not a capture date. Sign art is a reconstruction with simplified typography. The knight illustrations use the already licensed figurine photograph `shop-f1600`. No visitor guide, trade photograph or official graphic has been bundled. Secondary windows, service openings, furniture counts and the rear walls of the three low buildings are estimates. The inland lane has substantially weaker coverage than the forecourt. The regular openings on the flats and sparse grilles in the yard follow the measured massing and neighbouring buildings. The research did not establish the exact bay counts or any additional named shops there.

## Public steps

[The public way](https://www.openstreetmap.org/way/141054706) has 63 steps. Its street intersection is at 938.39, 189.01 and its lower end at 960.51, 218.27. [The transverse path](https://www.openstreetmap.org/way/1485907351) meets the first landing. Each tread and nosing is separate, with two levels of green tube rail and a masonry retaining side. The straight run, junction and total count are mapped. The distribution into 14, 16, 16 and 17 risers and the lower landing lengths are estimates. A local profile drops from −22.453 m to −34.612 m, with a continuous walking surface behind the treads. It corrects the original coarse interpolation down the cliff and supports the terrace above. The path continues onto the landing above the lower shore. This is not a water-level pier.

| File and source | Photographer | Capture | Licence and use |
| --- | --- | --- | --- |
| [ic-steps.jpg](https://commons.wikimedia.org/wiki/File:La_Valletta,_Malta_-_April_24,_2013_03.jpg) | Giorgio Galeotti | 24 April 2013 | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Grey stone steps, side rail and rock wall towards the Siege Bell. Orientation and railing details are regional evidence for this descent. |
| [ic-shore.jpg](https://commons.wikimedia.org/wiki/File:Valletta_(80636).jpg) | Rhododendrites | 18 October 2023 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The lower ledge and rough diagonal bedding of the harbour stone. |

Both files are unaltered Commons 1280 px previews. Only small quadrilaterals of rock are mapped to the separate retaining sections, using the respective 500 × 750 and 500 × 370 preview coordinate frames. Geometry, steps, handrails and the surrounding buildings are independent of these projections. The second projected surface is available under the same CC BY-SA 4.0 terms as its source.

## Checked viewpoints

Use the four numbers in the order x, z, yaw and pitch, in metres and radians.

| Place | Approach | Detail |
| --- | --- | --- |
| Ticket office | 976.07, 178.93, −0.5392, 0.088 | 982.54, 174.96, −0.5226, 0.016 |
| Malta Experience | 946.051, 179.27, 0.7168, 0.060 | 949.64, 181.46, 0.1556, 0.042 |
| Public shore steps | 941.224, 192.759, 0.9235, −0.550 | 956.12, 212.463, 0.9235, −0.550 |
| Beatu Nazju Falzon | 873.12, 126.30, −0.8221, 0.203 | 862.21, 124.22, −1.7671, 0.107 |

A clear through line to the tables runs from 947.62, 180.49 via 951.25, 183.94 and 958.34, 192.04 to 965.13, 199.27. The underlying OSM centreline grazes the mapped building, so this line is offset into the open court. For the bearing towards the Siege Bell use 950.529, 205.068, 2.3402, −0.078.

An isolated Three.js probe used the real game grade, building rings and frame transforms, with local test walls behind the doors. It checked finite mesh attributes, projection bounds, two depth rays for each of 24 openings and 1,527 unblocked points along the façade approaches. The stair walk remained clear at 1,170 positions on three parallel lines. The transverse landing, café aisle and two public gate approach segments were also clear. All 47 new collision rectangles are tagged `.infirmaryCoast`. The complete live world remains a separate integration check.

After the hooks were in place a second isolated run used the actual peninsula shell and the neighbouring Conference Centre and low service enclosure, limiting the lot loop to these seven polygons. Both rays cleared each of the 24 recessed fronts, 1,518 unblocked wall samples passed, all eight listed cameras were clear and all six approach segments passed. No metre-grid point inside the new forecourt or stair geometry was blocked at standing height without a corresponding collider.
