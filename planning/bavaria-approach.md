# Il-Baviera from the Old Mint side

Follow St Christopher Street past the fountain to West Street and turn east for the Auberge. The descending lane between the houses and the Design Cluster is **Triq San Karlu (St Charles Street)**. It terminates at a high wall. Walking through that wall to reach the palace would create a false shortcut.

[The model](../walk/src/bavariaApproach.js) follows the local OpenStreetMap survey, specifically [St Charles steps](https://www.openstreetmap.org/way/27043492), [St Christopher](https://www.openstreetmap.org/way/27043493), [West Street](https://www.openstreetmap.org/way/1026529111) and the [St Sebastian junction](https://www.openstreetmap.org/way/516198696). The landform and roof groups use the project's Planning Authority Malta 2018 digital terrain and surface models. Elevations below are local metres. Roof bands reflect a 2018 survey, with later changes interpreted from photographs.

| Plot | Edges | What is modelled |
| --- | --- | --- |
| [540662215](https://www.openstreetmap.org/way/540662215) | 0, 3, 4, 5 | The tall wall at the foot of the steps, West Street up to the palace return, St Christopher, then the houses facing the workshops. The short return of the actual palace belongs to 33506481. |
| [298475105](https://www.openstreetmap.org/way/298475105) | 0, 2, 3, 4 | The workshop block, its setback, screened upper floor, vents, planter boxes and the northern part of the roof garden. |
| [298475115](https://www.openstreetmap.org/way/298475115) | 3 | The 4.47 m wall and service door across the end. The Bull Street entrance, blue case and Carmelite fountain remain in the [Old Bakery study](forni.md). |

## Street evidence

* [Buildings of Malta, Triq San Karlu](https://www.buildingsofmalta.com/valletta-triq-san-karlu) records the lane in June 2017. [VAL 693](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/1615565928915-5TD3HRPACBZX8XT4GEP1/1+VAL+693+%28ss%29.jpg) establishes the direction and the terminal wall with small dark apertures and a rainwater pipe. [VAL 694–695](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/c40c2d89-6955-4774-896d-8a5ab08d86a6/2+VAL+694%2B695+%28ss%29.jpg) establish 16 and 19, the barred circular window in concentric stone rings, grey case over paired windows, white railing and the stack of dark timber galleries. [VAL 696–697](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/58a5ea86-bca5-46b9-a97d-52ade1f4edb5/2+VAL+696%2B697+%28ss%29.jpg) show 21–22 and 24, the bell, lamp and projecting grille, paired nut-brown and green cases, flower pots, the lower iron balcony, white case and drying lines. The catalogue establishes order. Door widths, depth, precise positions and obscured houses are estimates.
* [VAL 692, St Christopher Street](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/1615571301567-YN864U883G8A3RBRKBTU/1+VAL+692+%28ss%29.jpg), [June 2017 catalogue](https://www.buildingsofmalta.com/valletta-triq-san-kristofru), gives the small barred window over a rounded fanlight, dark gallery, cream cases, projecting iron balcony and laundry. The placement along this return is inferred from the street perspective.
* [The European Urban Initiative presentation](https://www.urban-initiative.eu/sites/default/files/2024-11/Valletta%20Design%20Cluster_0.pdf#page=20), published in 2024, supplies the clearest post-restoration view down the workshops. Compare the tall stone screen, coloured shutters, blue barred opening, ochre and red doors, crated evergreen shrubs, roof coping and guardrail with VAL 699 and 1454 before restoration. The date of the photograph itself is unspecified. [designMT's 2025 venue entry](https://www.designmt.org/valletta-design-cluster-2025-v1/) confirms the former abattoir reopened as the Design Cluster in 2021. The [Valletta Cultural Agency](https://vca.gov.mt/en/valletta-design-cluster/our-facilities/) describes the courtyard and public roof garden. The game models the exterior only. More distant colours, service openings, planting and the height of the restored upper walk are inferred.
* [Citizens of Malta](https://commons.wikimedia.org/wiki/File:Citizens_of_Malta.jpg) and [Citizen of Malta-2](https://commons.wikimedia.org/wiki/File:Citizen_of_Malta-2.jpg) informed the two small cats on the cream railing. Their precise balcony is uncertain. They are modelled as geometry. Like laundry, plants and shutter colours they depict a moment, rather than a permanent fixture.
* The Geo EXIF in the West Street photograph below puts the camera around (699.8, −241.4) pointing 141.29° true, intersecting this frontage around x700.4 by St Michael Street. The image reports 20 m positional accuracy. The three ground arches, recessed green doors, hazard and no-dumping notices, nine carved supports, shared iron rail, three shuttered openings below blind lunettes and cornice are visible. The registration to the block, dark rear of the right arch and thresholds are approximate. The photo predates the other evidence. The remaining West Street intervals use the survey heights and nearby proportions. No particular current tenant is inferred.

## Reusable photographs

The following JPEGs are unmodified originals. The geometry maps portions of them with new UV coordinates. Both images and any adapted image regions are covered by [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The other studies above were references only.

| Local key | Commons original and creator | Use |
| --- | --- | --- |
| [bp-arches](../walk/public/bp-arches.jpg) | [Valletta VLT 23.jpg](https://commons.wikimedia.org/wiki/File:Valletta_VLT_23.jpg), Continentaleurope, 24 December 2015, 1936 × 1936 | Reprojected dressed stone, upper lights, bracket faces and small notices on the arches |
| [bp-garden](../walk/public/bp-garden.jpg) | [Hidden green paradise in Valletta. Valletta Design Cluster.jpg](https://commons.wikimedia.org/wiki/File:Hidden_green_paradise_in_Valletta._Valletta_Design_Cluster.jpg), Renata Apan, 17 August 2023, 725 × 1080 | Overhead patch on the planted roof. Path alignment and distribution of individual trees are approximate. |

## Checks and viewpoints

The isolated geometry check sampled 46 recessed entries at three lateral offsets and four viewing heights, giving 552 clear rays through the wall plane. It checked finite buffers, cut spacing and 3,573 pedestrian samples at three offsets along West Street, St Christopher and the descending lane to the closed end. These checks used the project ground and the local shell and colliders. City-wide tests run separately.

| View | x, z, yaw, pitch |
| --- | --- |
| West Street, the three arches | 699.80, −238.66, 1.538, .281 |
| St Christopher, toward the workshops | 674.00, −218.14, 1.141, .235 |
| Workshop shutters and planters | 678.32, −185.72, .118, −.027 |
| Descent matching VAL 693 | 681.62, −184.93, −.064, .073 |
| No. 16 and its neighbour | 695.32, −183.78, −2.013, .677 |
| Iron balcony and cats | 702.16, −183.862, −2.091, .577 |
| Looking back up the steps | 712.06, −186.17, 2.896, .243 |
