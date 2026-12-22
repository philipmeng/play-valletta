# Auberge d’Aragon and the Marsamxett Road frontage

The footprint is [OpenStreetMap way 298475100](https://www.openstreetmap.org/way/298475100). Its long western side includes the main façade on Misraħ Indipendenza and the steep descent towards Marsamxett Road. This continuous footprint incorporates a separate, lower range of houses along the waterfront. The model keeps that break in height and architecture. [Our Lady of Pilar](https://www.openstreetmap.org/way/139435728) is a separate building about two metres east. The gallery for [Triq il-Punent](https://www.buildingsofmalta.com/valletta-triq-ilpunent) identifies the church beyond the rusticated corner on West Street. This module stops at the gap.

## Photographs used in the model

The three files in `walk/public` are unmodified originals from Wikimedia Commons. The projected details on the geometry use individual source coordinates and follow the same attribution and share-alike terms as their photographs.

| File | Photographer, date and licence | What is visible |
| --- | --- | --- |
| `ar-square.jpg` | [Valletta VLT 24](https://commons.wikimedia.org/wiki/File:Valletta_VLT_24.jpg) by Continentaleurope, 24 December 2015, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Front columns, rear pilasters, triglyphs, pendant lantern, plain rectangular hoods, worn stonework, closed louvres and the balustrade above the parapet. |
| `ar-shutter.jpg` | [Auberge plaque commemoration Valletta, Malta](https://commons.wikimedia.org/wiki/File:Auberge_plaque_commemoration_Valletta,_Malta.jpeg) by Continentaleurope, 24 December 2015, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Sill profiles, painted slats and the white tablet below the second tall window on the right when facing the entrance. Reference coordinates follow the upright image including the original EXIF orientation. |
| `ar-entry.jpg` | [Malta 60](https://commons.wikimedia.org/wiki/File:Malta_60.jpg) by Cibrev, 10 July 2018, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Five steps, stone cheeks, column shafts, concentric entrance mouldings, interlaced fanlight, narrow metal plates, a second flight of stairs and a rope beyond the doorway. Seasonal garlands are omitted. |

## Additional visual evidence

* [Buildings of Malta, Independence Square](https://www.buildingsofmalta.com/valletta-pjazza-independenza), June 2017. [VAL 679](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/1616337617412-XK832BNQN99EJZJ0XIHK/1%2BVAL%2B679%2B%28ss%29.jpg) shows three windows on each side of the portico, an open set of green shutters with a white sash, the flag and the change in stonework at the corner. VAL 680 records the inscription. VAL 681 looks into the vaulted entrance with a glass screen, an arch, a cord and light from the inner courtyard.
* [Buildings of Malta, VAL 685](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/aa067c22-2fb6-42ea-9330-3594f612dfd5/3+VAL+685+%28ss%29.jpg) and [VAL 1447](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/c5009a6d-cbc4-47d6-99c4-a982870e6ccd/3+VAL+1447+%28ss%29.jpg), June 2017. These two views establish the six high openings on the downhill side, the small vent between the first and second windows, a cable loop, the arched blue-green utility doors and the second arch. [VAL 686–687](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/0aa754c6-9efb-4161-91a0-b77febdf7226/2+VAL+686%2B687+%28ss%29.jpg) identifies the church. The positions of the last service doors are estimated where vehicles conceal the pavement.
* [Times of Malta, frontal view](https://timesofmalta.com/article/diary-english-teenage-girl-auberge-d-aragon-1894.1070463) and [the photograph](https://cdn-attachments.timesofmalta.com/9dc00a4f890e21a48e6d18507d1a81d9725f88ff-1701351951-6a79f173-1920x1280.jpg) show the complete square elevation and lower grilles without the line of parked cars. The door is shut in that view. The simulation uses the open state documented in 2017 and 2018.
* [Photograph of the harbour by Godwin Borg](https://commons.wikimedia.org/wiki/File:Dome_of_Church_of_Our_Lady_of_Mount_Carmel_Valletta.jpg), 30 January 2024, already included as `mx-dome.jpg`. Immediately left of the staircase up from the waterfront are fifteen upper lights in three groups. The middle of each group has a pointed pediment, the other four have curved ones. The outer balconies are longer than the central balcony. Another [view from the west](https://triciaannemitchell.com/wp-content/uploads/2016/06/valletta-malta-balconies-seaside.jpg?w=600) confirms the projecting rails and their relationship to the staircase. Ground-floor doors partly hidden by the outer harbour wall are inferred.
* The [18 November 2026 article on the portico](https://visitmaltanow.com/auberge-daragon-valletta-portico-history/) explicitly dates its main image to December 2015. Its publication date does not establish the 2026 state of the building.

## Placement and checks

The model exports `aragonCuts`, `aragonRoof` and `aragonFront` for all six edges. The 2018 Planning Authority DSM has an abrupt step toward the harbour behind the main range. The ground also drops by roughly 3.4 m over West Street. Local eaves are set at −3.617 m on the square and −11.581 m on Marsamxett Road. The rear roof rooms, hidden eastern walls and service openings are approximate. Their placement uses the terrain, footprint, sampled roof heights and visible window spacing. The small view into the vestibule is a reconstruction, and the building remains non-enterable.

On the 65.631 m square edge, the lower houses end at u 24.61 m. The centre of the porch is at u 45.533 m, close to (602.72, −248.37). Its opening through the street wall is 1.963 m wide and 4.722 m high from the local ground. The vestibule extends 6.525 m behind the façade. A 1.52 m limit on the depth of the shared wall strips keeps them from filling shallow openings on adjacent faces.

| View | Local x, z, yaw and pitch |
| --- | --- |
| Square approach from the west | 591.8, −245.11, −0.267, 0.208 |
| Entrance, fanlight and inner stair | 596.19, −247.685, −0.082, 0.196 |
| Commemorative plaque | 600.57, −239.15, 0.56, 0.267 |
| Down West Street | 604.181, −224.258, −0.418, 0.193 |
| Looking up at the waterfront houses | 620, −303, 1.397, 0.367 |

Isolated Three.js checks covered all six walls and 18 sorted openings with the real ground function, local collision perimeter and wall returns. Rays entered every recess and a second grid scanned the portico for holes. The steps are blocked to foot traffic. The line at x 598.02 and the turn east along West Street remained clear of the building, as did the proposed viewpoints. A software preview checked the photo orientation, plaque, stairs and shutter layout. These checks omit other buildings, the square planting and street props.
