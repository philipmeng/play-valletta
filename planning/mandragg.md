# Mandraġġ and Mattia Preti Square

The [housing model](../walk/src/mandragg.js) covers the four apartment buildings around Mattia Preti Square. The [Grand Harbour Regeneration Corporation](https://ghrc.gov.mt/projects/marsamxett-zone-regeneration) identifies the four blocks, travertine on Block 4, replacement windows and balconies and work on the surrounding pavements in 2020–22. Its before-and-after image files were unavailable during this pass. The clearest later photographic evidence covers the stair and St John Street side of Block 2.

## Position and height

The 16 December 2026 Malta extract records five levels and a height of 17.8 m for each block. Their building records were updated on 20 November 2026. The four outer rings and short returns in the game follow the building outlines. [Way 1575025033](https://www.openstreetmap.org/way/1575025033) interpolates house numbers 141–155 on West Street. [Relation 21868423](https://www.openstreetmap.org/relation/21868423) describes the estate’s residential land use. Neither is an additional building.

| Block and OpenStreetMap record | Façades and evidence | Roof level in game metres |
| --- | --- | ---: |
| [1](https://www.openstreetmap.org/way/1575025035) | West Street at 156 and 157, the offset stair end and the west side of the lane behind the monument | −10.39 |
| [2](https://www.openstreetmap.org/way/1575025032) | 141–155 West Street, including the raised platform at the square, and the opposite side of the lane | −8.79 |
| [3](https://www.openstreetmap.org/way/1575025034) | A long stack of open balconies towards the square, the chamfered corner, West Street 1–8 and the mapped entrance groups on Marsamxett Street | −10.85 |
| [4](https://www.openstreetmap.org/relation/21868422) | The restaurant and addresses on the east side of the square, 8–19 West Street, the St Lucia return and Marsamxett Street | −8.99 |

The roof datums reconcile the 2018 Planning Authority surface samples with the ground level around each block. One roof and four bands of upper windows extend around each footprint. On the uphill sides a lower window band ends where it would cross an entrance. These levels approximate the eaves. They do not measure individual floor slabs or reproduce internal yards.

## Street evidence

- [Statue of Mattia Preti, Manderaggio, Valletta, Malta](https://commons.wikimedia.org/wiki/File:Statue_of_Mattia_Preti,_Manderaggio,_Valletta,_Malta.jpg), 8 October 2023. The building behind the figure has three tall recessed strips of taupe infill and paired casements. The side has white panels and dark-framed enclosed balconies at both ends of alternate storeys. Each has a white slab, solid lower panel, tall glazing and small transom. A sloping red cap and a level pale coping meet over the stair. These features guide Block 2 and the corresponding return on Block 1.
- [Piazza Mattia Preti](https://commons.wikimedia.org/wiki/File:Piazza_Mattia_Preti.jpeg) and [Former Manderaggio Valletta](https://commons.wikimedia.org/wiki/File:Former_Manderaggio_Valletta.jpeg), Continentaleurope, 19 April 2016, plus [Malta 63](https://commons.wikimedia.org/wiki/File:Malta_63.jpg), Cibrev, 10 July 2018. These show the opposing stairs and the wider context including the stacked open balconies, narrow stairwell glazing and white backing towards the western side of the square. They predate refurbishment. The later view takes precedence where they overlap.
- [Da Mattia’s directory listing](https://www.yellow.com.mt/da-mattia-pizzeria-e-trattoria/restaurants/) and [exterior photograph](https://www.yellow.com.mt/sys/img/1043/45182/metadata/6839808e8879d.jpg), capture date unknown. The visual reference for the three tall lights, panelled navy surround, pale column, gold lettering and perpendicular sign was inspected separately during this pass. The [restaurant node](https://www.openstreetmap.org/node/5366669721) is on Block 4 at 1 Mattia Preti Square and was checked on 3 November 2026. The sign is redrawn in the game.

Numbered points set out entrances where possible. A house number may represent a unit upstairs. Shared access openings, intervals between numbered endpoints, cupboard doors, the unphotographed street returns, glazing colours and gallery spacing are reconstructed. Near two joints on Block 4 the openings move slightly inward to keep each on one face. The courtyard interiors and stair terraces remain closed to walking. No photographs are redistributed by this module.

## Checks

An isolated test used the active terrain and all 21 public edges. It checked positive dimensions, ordered non-overlapping cuts, finite Three.js extrusion vertices, self-intersections of the four cut outlines and six candidate viewpoints on public ground. The model introduces no new street obstacles.

## The paved square

The [central terrace](../walk/src/preti.js) follows the park and the oblique permit bays on its seaward side. [OpenStreetMap node 5299896932](https://www.openstreetmap.org/node/5299896932) locates the bronze bust. Its front, the projecting arms, palette and monument plinth are modelled as separate surfaces. The inscription and front of the bronze use [Bis-Serjetà?’s October 2023 photograph](https://commons.wikimedia.org/wiki/File:Statue_of_Mattia_Preti,_Manderaggio,_Valletta,_Malta.jpg), CC0. The back and side profiles are estimates.

The U-shaped pale benches, three back slats, narrow white lamps, planting beds and parking positions follow the 2016 and [2018](https://commons.wikimedia.org/wiki/File:Malta_63.jpg) views. The 2023 photograph also shows low hedges beside the bust. Planting, bench counts and parked vehicles may have changed. Visit `?view=mattia-preti` to look inland towards St John Street, or `?view=da-mattia` to inspect the shopfront. The shop panel links its own street-level reference separately from the photograph of the square.
