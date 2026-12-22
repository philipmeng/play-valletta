# St Mark Street to the Marsamxett ferry

Open **City map** for four walks on the Valletta side of Marsamxett Harbour. You can leave the guide at any time and use the same public passages in free roam. The ferry is moored scenery. It does not take players outside Valletta.

| Link suffix | Length | What to look for |
| --- | ---: | --- |
| `?walk=sliema-ferry` | 171 m | The museum doors, the underpass at Great Siege Road, two levels of windows at Cockney’s, queue shelters and the ferry |
| `?walk=porticello` | 69 m | The old Marine Police Station, waterfront dining terrace and a vaulted passage through the building onto the quay |
| `?walk=under-the-spire` | 110 m | Miceli Store, the Mandraġġ curtain, blue and cream timber galleries, open iron balconies and the tower of St Paul’s Pro-Cathedral |
| `?walk=windmill` | 305 m | Sappers Street, the curved blue balcony opposite Hastings Gardens, the House of Four Winds, St Andrew Street and the lower battery |

For direct views, use `?view=quay-vault`, `?view=cockneys`, `?view=marsamxett-ferry`, `?view=marsamxett-blue` or `?view=windmill-round`. Add `&near=1` for a closer view. The location button opens the source image and a note about the place.

## What changed

The model replaces 295 standard façade sections on 86 exposed edges of 19 mapped footprints. The frontages total 1,229 m, including both sides of some streets. Each footprint can include more than one address. The 132 new recessed entrances include service doors and boat stores. The 15 additional photographs are credited individually in the [photography inventory](street-photo-sources.json), the photo viewer and the offline credits.

| Area | Edges | Recesses | Evidence and limitations |
| --- | ---: | ---: | --- |
| [Windmill Street and Sappers Street](windmill.md) | 26 | 29 | Includes the 2026 curved corner gallery. Secondary sides and the lower battery have fewer reliable photographs. |
| [Fortress Builders Interpretation Centre](fortress-builders.md) | 11 | 25 | Includes the white lower doors, tablet and high entrance. The old furniture workshop stands on the other side of the stairs. |
| [Old Marine Police Station and waterside vaults](porticello.md) | 20 | 29 | Includes both sides of the passage and the harbour terrace. The two small utility buildings have estimated openings. |
| [Ferry approach and street below St Paul’s](../walk/src/ferryLanding.js) | 29 | 49 | Includes the stepped restaurant windows and the façades at 54–58. Details on the upper returns, neighbouring houses and service buildings are partly inferred. |

## How the photographs inform the model

- [Panek’s 14 May 2025 photograph of 54–58](https://commons.wikimedia.org/wiki/File:Triq_Marsamxett_54-58.jpg) establishes the order from the spire towards the low service wall. Four cream cases alternate with open loggias, followed by the white and blue shutters, two weathered low boxes, a wider slate case and the pair of cobalt galleries. Each of the nine projecting cases has its own front cut from the photograph. The sides, roof sheets, glazing bars and supporting brackets are three-dimensional. The hidden wall depth, rear apartments and most side-street doors are estimates.
- [Qoan’s view from the landing](https://commons.wikimedia.org/wiki/File:Il-Belt._Katidral_ta%27_San_Pawl_u_Mandra%C4%A1%C4%A1_1.jpg) and [view across the boat stores](https://commons.wikimedia.org/wiki/File:Il-Belt._Katidral_ta%27_San_Pawl_u_Mandra%C4%A1%C4%A1_2.jpg) show the upper row of green galleries, the limestone cordon, the western return and the yellow wall with blue roof trim in November 2017. These do not establish the current paint colour of every door.
- [Cockney’s street frontage](https://www.thefork.com/restaurant/cockney-s-restaurant-r856045), [an oblique view up St Mark Street](https://note.com/noble_finch4545/n/n4bde26645ce6) and [the terrace opposite](https://bookia.mt/restaurants-malta/cockneys-restaurant-valletta) show varnished timber, the low door on the left, the second door under the level sign, shorter panes uphill and the high bastion behind. These are visual references only. The sign is redrawn. The exact furniture, interior, entrance depths and distribution of services below the terrace are estimates.
- [Chris Olszewski’s port](https://commons.wikimedia.org/wiki/File:Sliema-Valletta_Ferry,_Malta,_2026,_01.jpg) and [starboard](https://commons.wikimedia.org/wiki/File:Sliema-Valletta_Ferry,_Malta,_2026,_02.jpg) photographs of 17 September 2026 provide the separate window bands and reference for the twin hulls, raised ramp, seats, bridge, life rings and open rails. The craft and berth are a reconstruction at the [mapped Valletta landing](https://www.openstreetmap.org/node/603570590). The location at rest, height and arrangement of the [temporary shelters](https://www.mappytravel.com/sliema-valletta-three-cities-ferry-bus/) are approximate. The [2018 landing proposal](https://era.org.mt/wp-content/uploads/2019/11/3.-28.09.2018_Valletta-PDS_v3.1.pdf) describes proposed works. It was not used as proof of a completed terminal.
- The offline game retains the full originals of the May 2025 street view and both September 2026 vessel views. For rendering, only the image regions that hold the relevant joinery and window bands are copied to the GPU. The original photographs remain available in the place cards.

## Two levels and a public vault

[St Mark Street](https://www.openstreetmap.org/way/22888096) crosses under [Great Siege Road](https://www.openstreetmap.org/way/1336410339). The [history of this crossing](https://timesofmalta.com/article/a-look-proposed-gates-carriageways-marsamxett-landing-years.1071750) describes the wider replacement of the older tunnel. The deck elevation, portal positions and pavement transitions interpolate the Planning Authority’s 2018 terrain data. The modern soffit and side walls are estimated. Both levels support walking, wayfinding, jumping and saved positions. The two tunnels have independent portals so a route from here to Jews’ Sally Port must return to the surface between them.

The [quay passage](../walk/src/porticelloPlan.js) uses a single pair of opening intervals for the walkable footprint, masonry, wall strips and collision fences. Three-dimensional returns and the vault occupy the gap above the public way. Its approximately 4.55 m width follows the visual proportions of the entrance. The earlier continuous building outline had sealed the passage.

The [Mandraġġ wall](../walk/src/mandraggWall.js) follows the break of slope between the two roads. The high pavement, retaining wall and lower quay are separate surfaces. A player can use the street connections and stairs to move between them. The previous blended terrain had allowed walking straight up the face.

## Verification

The two test groups passed 92 and 65 checks respectively. The new photo-region assertion checks every sampled vertex against the part of the photograph loaded for rendering. It includes the low painted wall and service doorway to the right of the blue galleries. All 445 embedded images matched the production files.

During the city build I counted the calls to the standard façade builder in [peninsula.js](../walk/src/peninsula.js), grouped by mapped footprint and edge. The number of edges with at least one standard bay fell from 528 to 442, and the number of standard bays from 2,192 to 1,897. These remaining edges belong to 124 footprints, including parts of Lascaris Wharf, Barriera Wharf and Mediterranean Street. An edge can include both individually modelled and standard bays. This count excludes separate landmark models and does not measure how many individual addresses have recent photo coverage.

From `walk`, run `node --test --test-concurrency=1 tests/*.test.js`. The checks include both directions at 8×, doors from either side of their centre, the visual targets on both camera settings, the two-level road crossing, clearance under the vault, street connections, the city boundary and the new collision footprints. Run `npm run portable` and `node scripts/check-portable.mjs` to build the single-file game and check every embedded image against the production build.
