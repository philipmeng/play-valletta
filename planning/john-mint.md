# The blue shrine on Old Mint Street

## The corner

The [Superintendence of Cultural Heritage inventory, 00563](https://schmalta.mt/wp-content/uploads/2023/08/00563.pdf#page=2), published 27 August 2012, marks the **south side of Old Mint Street**, a short distance west of St John. The shrine faces across Old Mint from the block containing St Augustine’s church. The turn on either side of the street is staggered. [Pygar1954’s 2019 view](https://commons.wikimedia.org/wiki/File:Nicpmi-00563-1_valletta_niche_madonna_of_mount_karmel.jpg) places the camera at 35.899012, 14.510683 and identifies 135 Triq iż-Żekka. The model places the case 3.46 m from the St John end of this wall, at approximately (337.32, −167.31). The camera position and inventory map establish the wall. The precise offset and height are estimates.

The inventory shows an earlier metal case with a peak, cross and lamps. A photograph on 12 October 2019 shows the bare recess, a window directly above and a pipe to the left. The [plaque close-up](https://commons.wikimedia.org/wiki/File:Nicpmi-00563-3_valletta_niche_madonna_of_mount_karmel_plaque.jpg) dates the decree to 4 October 1954. The [8 May 2022 view by Pygar1954](https://commons.wikimedia.org/wiki/File:Nicpmi-00563-Malta-Valletta-Niche_of_the_Madonna_of_Mount_Carmel.jpg) shows a blue case with white mouldings, two red votives and a brass cross. This is the most recent direct view used here.

The 2022 view is already registered as `zk-icon`, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The [model](../walk/src/johnMint.js) maps parts of that photograph separately to the painting, small prayer cards, votives and plaque. These mapped adaptations retain the same licence. The fluted sides, glass, door edging, lock, hinges, shelf, mouldings and cross use original geometry. The lower recess uses relief on the existing solid wall. No additional image files are distributed.

## The neighbouring walls

- [Way 730429469](https://www.openstreetmap.org/way/730429469) has 59.10 m on Old Mint from St Mark to St John and 23.70 m descending St John to St Patrick. The stepped roof follows the changing surface heights, dropping from about 40 to 32 m above sea level. The two walls have 15 and six inset doorways respectively.
- [Way 730430035](https://www.openstreetmap.org/way/730430035) includes 14.45 m on St John and 61.59 m on Old Mint behind the [Augustinian community](https://agostinjani.org/what-we-do/pastoral-communities/valletta/). The survey supports a long and much higher roof on this side. Window courses run level across the slope. The plain stone service entries, barred windows and upper lights are architectural interpolation outside the photographed niche.
- The [St Patrick corner view, 9 October 2017](https://commons.wikimedia.org/wiki/File:Buildings_in_Valletta_17.jpg) informs the rough ashlar, painted sashes, ironwork on carved consoles and square fanlight on the descent. [Martin Furtschegger's Old Mint view, 12 September 2015](https://commons.wikimedia.org/wiki/File:Triq_Zekka_(Old_Mint_Street),_Valletta_-_panoramio.jpg) and [St Mark Street views on Buildings of Malta](https://www.buildingsofmalta.com/valletta-triq-san-mark) inform the painted cases, shutters and drying rails. They establish local examples, not a verified sequence of doors. Individual bay positions, balcony widths, colours, windows and storey counts away from the niche are reconstructed.
- [Times of Malta](https://timesofmalta.com/article/Snacks-and-the-city.445351) documents Joe Frendo’s bakery on Old Mint. A [directory entry](https://mt.near-place.com/joe-frendos-bakery-23-old-mint-street-valletta) gives number 23, while the [mapped bakery point](https://www.openstreetmap.org/node/2804607439) falls inside the south block. No current photograph securely ties the bakery to a specific door, so the study leaves the entrances unsigned.

Footprints and street alignments © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Roof groups and changes in street level use Planning Authority Malta’s [2018 surface model](https://portal.data.gov.mt/dataset/digital-surface-model-2018) and [terrain model](https://portal.data.gov.mt/dataset/digital-terrain-model-2018), CC BY 4.0, sampled at several offsets from the walls and fitted to the game datum.

## Views and checks

| View | x | z | Yaw | Pitch |
| --- | ---: | ---: | ---: | ---: |
| From St John | 342 | −171 | 2.520 | 0.150 |
| Case and upper window | 338.41 | −171.40 | 1.855 | 0.231 |
| Madonna of Mount Carmel | 337.24 | −170.84 | 1.548 | 0.274 |
| Glazed painting and red lamps | 337.29 | −169.62 | 1.560 | 0.359 |
| Old Mint houses | 315 | −168.48 | −1.540 | 0.620 |

The four isolated façades passed finite position and UV checks. Probes at 1.366 m and 1.696 m from 0.73 m in front of all 21 thresholds reached the recessed doors. From the first four viewpoints, the painting, inscription, prayer cards, right votive and cross were each the nearest opaque surface on their respective sightlines. The checks use the current grade, local façade geometry and perimeter fences. Other city geometry and street props are tested separately.
