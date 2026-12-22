# St Paul Street, 1926 Le Parisot

The entrance at [76 St Paul Street](https://1926leparisot.com/contact-us/) is beside the Church of St Paul’s Shipwreck. The hotel and the house to its east close the missing frontage before [the mapped house at 79](https://www.openstreetmap.org/way/1224770001).

## What the photos establish

- The [hotel’s own entrance photograph](https://1926leparisot.com/wp-content/uploads/2023/07/Le-Parisot-2560-x-1707-WebSite.jpg) shows a pair of dark blue panelled doors, brass lion knockers with loose rings, a vaulted lobby with clusters of hanging bulbs, a tile border, framed pictures and a dark inner doorway. The [gallery interior](https://1926leparisot.com/wp-content/uploads/2023/07/Le-Parisot-960-x-1131-Website-2.jpg) shows pale casements behind the dark exterior. The files are in the operator’s July 2023 media directory. Their capture dates are unknown.
- [Betty’s Vacation, 2 December 2021](https://www.bettysvacation.com/palazzo-jean-parisot-boutique-suites-valletta-malta/), updated 31 December 2025, shows both [the open entrance](https://www.bettysvacation.com/wp-content/uploads/2021/11/1-Palazzo-Jean-Parisot-Boutique-Suites.jpg) and [the closed leaves and olive pots](https://www.bettysvacation.com/wp-content/uploads/2021/11/3-Palazzo-Jean-Parisot-Boutique-Suites.jpg). The stepped mouldings above the arched fanlight, small grated opening, circular projecting sign, rectangular plaque, paired square lights and two clipped olive trees follow these images. The model uses the current hotel name on simplified lettering in the older sign arrangement.
- [Looking up from the pavement](https://www.bettysvacation.com/wp-content/uploads/2021/11/2-Palazzo-Jean-Parisot-Boutique-Suites.jpg) shows the church immediately to the left, a broad dark four-light gallery with an end casement open, a narrower raised-panel three-light case flanked by open ironwork and the higher shared balcony. At right the next house has a small projecting case between tall grille windows, a wider five-light gallery above it and three recessed upper lights. That neighbour is provisionally associated with 78 by its position before 79. The street number, arrangement of the lower door and exact division between houses remain uncertain. No business name or street number is displayed there.
- No hotel or review image is redistributed. The modelling uses geometry, procedural lettering and the existing licensed glazing samples from the common sash and gallery helpers. The photographed cases on the separate `lv-pair` property have a different profile and do not stand in for this hotel.

## Position and limits

The 2018 surface survey shows a higher western roof around 60 m above the survey datum at x 477–482 and lower readings around 55–59 m east of it. The street edge on this narrow street is smeared across several raster cells. The model follows the adjoining street wall at z 167.68–167.92 with a small westward continuation beside [the church](https://www.openstreetmap.org/way/33459935). This leaves about 2.8–3 m across the side lane. The stepped outline and roof heights are an infill estimate between the church, the historic core wall ending at z 154 and the surveyed western wall of 79. The upper setback, rear and alley openings are approximate.

`parisotRing` in `parisotPlan.js` is shared with navigation. The two openings in `parisotCuts` are measured from its second point along edge 1. The recesses are cut through the solid plan below their lintels. The perimeter stays closed to movement. The 3.892 m of modelled vestibule give a view through the doorway.

| View | x | z | yaw | pitch |
| --- | ---: | ---: | ---: | ---: |
| Street approach | 476.89 | 169.90 | −0.530 | 0.360 |
| Open doorway and hall | 480.041 | 169.556 | −1.611 | 0.059 |
| Looking up the gallery stack | 477.78 | 169.54 | −0.622 | 0.923 |
| East neighbour | 486.69 | 169.47 | −1.698 | 0.266 |

The isolated Three.js run used the game ground and the church, opposite block and adjacent house perimeters. All four depth probes passed and all 1,450 unblocked frontage and alley samples were clear. A walk from 475.24, 168.578 advanced 145 increments of 0.091 m along the alley to z 155.383. All four viewpoints were clear. No full-city build was run for this study.
