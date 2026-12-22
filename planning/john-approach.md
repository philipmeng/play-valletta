# St John Street approaches to the square

## Street model

The model uses the complete west-side street frames, ordered from Merchants Street towards Republic Street. The piazza module keeps its own corner at either end. The watch shop retains the last 10.36 m before Republic Street.

| OpenStreetMap way and edge | Part of the wall in metres | Additional openings | Shop-centre street levels |
| --- | ---: | ---: | ---: |
| [540662453](https://www.openstreetmap.org/way/540662453), 10 | 4.300–25.760 | 5 | +0.904 to −0.527 |
| [730430041](https://www.openstreetmap.org/way/730430041), 4 | 0–25.614 | 6 | +1.823 to +1.994 |

Merge the tuples returned by `johnApproachCuts(id, edge, L)` with the square and watch shop cuts in ascending order. Call `johnApproach(w, face, id, edge, top)` once per full edge. It closes the existing shell above +13.66 or +15.55 to the shared +18.40 m parapet. The arch spring is level at +5.259, with a 3.02 m clear span and insets of 1.22–1.88 m. Each threshold follows the high jamb of its opening. The northern roadway falls about 36 cm per bay. The rhythm and count follow the measured span and corner modules. The 2018 Planning Authority surface model supports a taller common street elevation. It cannot resolve individual shop entrances or coping heights.

## What the pictures establish

- [Marie-Lan Nguyen's 6 May 2012 detail](https://commons.wikimedia.org/wiki/File:Malta_scouts_annual_parade_2012_n02.jpg) shows the stacked stone balconies alternating with a plain recessed window, grey divided louvres, three brackets under each projecting slab and small dark vents. The [wider view](https://commons.wikimedia.org/wiki/File:Malta_scouts_annual_parade_2012_n01.jpg) shows the return towards the cathedral steps. Both are CC BY 2.5. These were used for visual comparison.
- [Txllxt TxllxT's 8 October 2017 view](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_St._John%27s_Square_-_Monument_to_Enrico_Mizzi.jpg), CC BY-SA 4.0, shows the stepped rustication on the end piers, radial joints turning into horizontal courses, lanterns within the arch heads, ventilation and the contrast between dark shutters and glazed displays. The upper floors use the same small samples from the registered `pz-wings` image as the piazza. The exterior material and shop library require no new image registrations.
- [Life Globe's additional street view](https://life-globe.com/image/cache/catalog/malta/ploschad-svyatogo-ioanna/st-johns-square-valletta-2-915x603.jpg) gives another angle on the shadows and dark shop fascias. A capture date could not be verified. The full line of current shopfronts is not visible in the available material.
- [Honest Pharmacy](https://www.pharmacy.mt/valletta/honest-pharmacy/) occupies Shop H in Block 2. See also the [23 August 2026 listing](https://timesofmalta.com/article/pharmacies-open-today-august-23-2026.1133037) and [7 May 2025 planning notice PA/02835/25](https://www.gov.mt/en/Government/DOI/Government%20Gazette/Documents/2025/05/Government%20Gazette%20-%207th%20May%20PA.pdf#page=4). Its name and use are supported. The door at local (340.82, 24.77) is an estimate near the [mapped shop](https://www.openstreetmap.org/node/14384567703). The placement, white lettering on green, pharmacy cross and shelves interpret the available evidence. The planning record establishes a proposal for signs, without documenting the finished design.
- A [June 2021 planning notice for Shop G](https://www.gov.mt/en/Government/DOI/Government%20Gazette/pa/Documents/Planning%20Authority%20Notices%20dated%2030th%20June%2C%202021.pdf#page=2) informed the unlabelled café counter. It does not establish current trading. The remaining unnamed displays, door locations, shutter positions and upper window sequence between photographed points are estimates. Nearby [Valletta Glass](https://vallettaglass.com/visit-our-glass-factory/), [Manouche](https://www.openstreetmap.org/node/10751044505) and [KIKO](https://www.openstreetmap.org/node/11924880704) belong to the corner, the square and the Merchants Street frontage respectively. They are left to those models.

## The Merchants Street kiosk

[OpenStreetMap way 418085456](https://www.openstreetmap.org/way/418085456) is tagged as a kiosk with a 28 August 2025 check date. Its eight surveyed plan points put the centre at (349.51, 102.435). The [2026 Valletta guide by Heather on her Travels](https://www.heatheronhertravels.com/things-to-do-in-valletta-malta) identifies the green serving kiosk on the Merchants Street corner with Luciano's. The newsstand near the Savoy has a separate polygon and design.

The [Albatros street photograph](https://www.albatros.pl/ibepublic/.imaging/focalpoint/3-2/1920x/dam/jcr%3A8df9f6bb-3876-4947-835d-217854c610e9/Malta_Valletta_streetAtmosphere_116_AT.jpg) shows a green domed octagon with slender gilt posts, scrolls, diamond trim, recessed panels, a row of ventilation grilles, raised hinged shutters and projecting serving boards. A [second view from Life Globe](https://life-globe.com/image/cache/catalog/malta/ploschad-svyatogo-ioanna/st-johns-square-valletta-5-915x602.jpg) confirms the counter, roller equipment and relation to the limestone wall and trees. The [venue gallery](https://www.eatoutmalta.com/restaurant/luciano/profile) includes the terrace from above. The close photographs are undated. The later site checks support the presence and use of the kiosk, while the colours and details follow the photographs. No web image from this group is packaged. The number of open serving hatches, exact height and counter equipment are estimates. Temporary menu boards, the chef cutout and loose café seating differ between the images and were omitted.

## Camera and clearance checks

Coordinates are local metres with yaw and pitch in radians. These poses are clear against the isolated shell and supplied street fixture snapshot.

| View | x | z | yaw | pitch |
| --- | ---: | ---: | ---: | ---: |
| Stone balconies towards Republic Street | 346.30 | 40.49 | −2.177 | 0.492 |
| Honest Pharmacy | 345.47 | 22.74 | 2.742 | 0.175 |
| Window display near the square | 343.01 | 84.30 | −2.494 | 0.331 |
| Arcade from Merchants Street | 344.54 | 98.52 | −2.210 | 0.403 |
| Luciano's kiosk from the junction | 344.75 | 105.59 | −0.583 | 0.111 |
| Serving window and counter | 346.70 | 104.52 | −0.641 | −0.051 |

An isolated combined shell check covered the eleven new openings, two corner arches and two Rolex bays. All 30 rays reached opaque backing beyond the minimum required recess. The projected points remained in the registered `pz-wings` crop. The 341.47–344.85 m street lane was clear from z 18.6 to 103. The continuation at x 343–345.25 between z 98.52 and 107.52 was clear too. Four overlapping `lucianoKiosk` colliders fill the octagon. With the supplied street fixture snapshot they account for 42 half-metre grid samples including pedestrian clearance and 12 one-metre samples. The two existing Luciano corner view rays missed the kiosk. A separate height sweep around the serving boards found no low protrusion at a clear standing point. These checks exercised the two street frames and surrounding fixtures in isolation.
