# Watching the noon salute from Upper Barrakka

Open the game with [the Grand Harbour link](../walk/index.html?view=salute) or walk to any bay of the open arcade facing the harbour. The button works in free roam and at the end of the guided walk. Selecting **Watch the noon salute** uses the clear sightline from the public terrace at x 186.65, z 293.90. The player remains at their original position. The direct link waits for the button press so that a browser can enable audio in response to the gesture.

## What was blocking the view

The old view turned the player's eye in place. In a 0.33 m sampling grid, the rail or a visitor blocked the line to the gun at 54 of the 131 valid positions which offered the button. The old progress check also excluded another 116 nearby free-roam positions. The [garden](../walk/src/gardens.js) now checks distance along and across the arcade, independent of tour progress. The iron rail, its limestone curb and the visitors stay in the scene.

Beyond the firing gun the long edge between [185, 319] and [121, 338] of the general coastline crossed the gun platform. Its generated masonry rose to nearly 5.8 m above the game datum. The bright painted coping visible behind the other guns is part of the actual battery model. The [coast wall generator](../walk/src/peninsula.js) now keeps only the lower retaining face where the platform supplies its own masonry. Collision along the outer parapet follows the real lower stonework. A solid strip behind that parapet closes the part of the rampart that the old free-roam outline cut through at the foot of the cliff. The road below still runs past the outside of the wall.

## Terrain check

The 56 m transition between the central walking route and the coastal survey extended the raised garden over the lower battery. In [coast.js](../walk/src/coast.js) the terrain now returns to the survey in a band 18 to 26 m seaward of the arcade axis. A full survey grid cell separates the change from the public rail. The same formula supplies the rendered paving and the movement surface. The Lascaris shelf terminates on the diagonal coast instead of projecting through the grade of the lower road.

The [Planning Authority Malta 2018 terrain model](https://portal.data.gov.mt/dataset/digital-terrain-model-2018/resource/ae75c703-caff-4d98-bb7e-e71e598ac706), adapted under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), gives the following 3 × 3 median values on the source 1 m grid. Positions in the table are local horizontal game coordinates. The harbour datum is 48 m above sea level.

| Location | x | z | Survey elevation | Local level |
| --- | ---: | ---: | ---: | ---: |
| Public lookout | 186.65 | 293.90 | 54 m | +6 m |
| Ground under the firing muzzle | 184.07 | 318.72 | 47 m | −1 m |
| Western gun platform | 163.70 | 327.40 | 47 m | −1 m |
| Outlying gun platform | 201.00 | 307.00 | 47 m | −1 m |
| Ground beyond the rampart | 186.00 | 331.00 | 24 m | −24 m |
| Ground near the lower buildings | 198.00 | 334.00 | 22 m | −26 m |

The bundled 4 m grid is a smoothed derivative. The individual stones, muzzle elevation, recoil, smoke movement and firing delay are estimates for the simulation. A [2017 Commons photograph](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Upper_Barrakka_Gardens_15_Terraced_Arches_1661_-_Saluting_Battery.jpg) shows the view before repaving. The game keeps the later paved battery surface.

## Replay and verification

The [renderer](../walk/src/render.js) uses the same coordinate frame for the firing carriage, muzzle light, short-lived luminous core and expanding smoke. The first painted frame shows the flash even when a slow device takes a long frame. The carriage rolls back on its bed and settles. The frame widens slightly as the plume rises. Steady camera mode keeps fixed framing. During the close-up the live caption stays accessible to screen readers and the visible controls occupy opposite top corners. Escape, the close button or a movement key leaves the close-up. The view also returns automatically, with replay ready at the terrace.

Run `node --test tests/salute.test.js` from the walk directory. The tests include the real terrain, coastline, railings, garden, animated visitors and battery. They exercise the nine bore axes, level rays above the harbour, the actual first surface seen at four points along the working barrel, the flash and smoke, and five screen sizes in both camera modes. A separate full-city check sampled 544 rays at 16 moments. Before correcting the coast, 260 met another object. After the correction all 544 sightlines reached their intended targets.

## Walking beneath the terrace

Run `node --test tests/roaming.test.js` to check the lower retaining wall with the surrounding city. The half-metre flood reached all 287 named sections and about 341,793 m² of connected ground. Four new collision boxes cover 234 m² of formerly clear cells inside the stonework. This measurement excludes the player's clearance and cells already occupied by other walls. The public approach at (186.5, 294) and the footway below the Lascaris shelf at (143, 333), (143, 334) and (144, 336) remain connected to City Gate.

The one-metre inspection checked 344,827 walkable points for a floor and standing room. It also tested the actual rendered triangles at 232 formerly walkable points inside the rampart. Each of those points now meets the gun deck at local level −0.89 m or the coping at −0.12 m. The distinction matters because clearing the blocked view should leave the stonework beneath the guns intact.
