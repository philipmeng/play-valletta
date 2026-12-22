# Republic Street at numbers 79 and 81

Use `?view=republic-red-door` to stand just downhill from [Ardnael at 77](ardnael.md), then use **Closer look** to inspect the red door. At `?view=painted-galleries` the camera looks past the wine-red pair to [the ochre door at 83](painted-lower.md).

## Comparing the two dates

The [June 2025 walk through Valletta](https://janc100967.blog/2025/06/25/valletta-malta-day-2-240625/) describes leaving the Palace and walking downhill on Republic Street towards Fort St Elmo on 24 June. The [photograph in that passage](https://janc100967.blog/wp-content/uploads/2025/06/img_7084.jpg?w=577) shows a red pair of doors under the number 79. The small gallery above it is red too. The neighbouring arch has a pale surround, a dark door and three white brackets supporting a much wider, almost black gallery. Farther down, the circular grille, rose-coloured projecting room and the tall wine-red door match the March images. This photograph was used for visual comparison only. June is the date of the diary account. We have no separate camera timestamp for that frame.

The game includes these two photographs by Richard Mortel, taken on 28 March 2025, under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Their original images remain available in the comparison panel. Individual parts of the images are perspective-mapped onto separate pieces of geometry in the scene.

- [Valletta streets, Malta, 2025](https://commons.wikimedia.org/wiki/File:Valletta_streets,_Malta,_2025.jpg), `rp-run`, shows blue paint at the narrow door and small room beside the jeweller’s sign. The model follows the later red appearance while retaining the opening positions and March glazing. The date or cause of the difference in colour is unknown.
- [Valletta, Malta, 2025 (2)](https://commons.wikimedia.org/wiki/File:Valletta,_Malta,_2025_(2).jpg), `rp-doors`, resolves the black 81 plate, two levels of ironwork, arched entrance, shutters and unfinished wooden bay. Zoom into the second frame in the number 79 comparison to inspect the grille at 81.

## From the pavement

The following are modelling dimensions relative to the St Dominic Street end of [way 261426806](https://www.openstreetmap.org/way/261426806), edge 4. The spacing is fitted to the visible sequence between the jeweller and the next shop. It is approximate. The house numbers on 79 and 81 are legible. We have left the intermediate entrance and shutter unnumbered.

| Offset downhill | Feature at street level | Evidence above |
| --- | --- | --- |
| 5.54 m | Red leaves, small plate and dark transom | Two-light projecting timber room partly hidden by Ardnael’s shop sign |
| 8.38 m | White dressing, curved shoulders and a dark arched door | Broad dark gallery with five lights, transoms and a separate upper railing |
| 10.98 m | Narrow maroon hatch and closed shutters | Seam where the pale render gives way to older stone |
| 13.14 m | Door 81, iron grille with pointed tips and a smaller round opening above | Weathered red timber panels and a deeper curved support |
| 16.28 m | Wine-red door with grille and square opening over the hood | Downhill end of the same five-light gallery |

The [model](../walk/src/paintedUpper.js) cuts the five openings into the parent wall. The lower block adds three more. Each threshold follows the street grade and keeps the original collision boundary. Depths, the high windows beyond the frame and the far end of the temporary light string are inferred. The model makes no assumption about the rooms behind the doors.
