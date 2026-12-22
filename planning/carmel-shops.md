# Old Theatre Street from West Street to the basilica

The model follows edge 5 of [OSM way 540662213](https://www.openstreetmap.org/way/540662213). The frontage starts at (510.66, −221.55) and ends at (510.64, −198.25). The separate basilica model in `marsamxett.js` starts at the latter corner. Three openings pass through the shared shell. The rooms show shallow views from the street and have no public traversal. The existing terrain and the footprint of the public street are unchanged.

## Reading the street

The [4 December 2022 approach photograph](https://commons.wikimedia.org/wiki/File:Niche_of_St_Joseph,_Valletta,_Malta.01.jpg) by Nenea hartia establishes the sequence in a single exposure. The statue is on the near left corner when looking towards the basilica. A stretch of nearly blind limestone wall leads to a blue shutter, a lantern, the oratory and two shops. The [second exposure](https://commons.wikimedia.org/wiki/File:Niche_of_St_Joseph,_Valletta,_Malta.02.jpg) shows the same shrine from West Street. On the last 16.48 m of edge 4 on West Street the second exposure shows four narrow blue galleries with stepped bases above the doors and four larger ones on carved limestone supports above them. The number of panes and the spacing of the louvres are inferred where foreshortened. The two levels have different window and panel textures. Use `?view=west-galleries` to look along the return. The projecting figure and tablet face diagonally across the intersection. The identification as St Joseph at 127 Triq il-Punent, at the Old Theatre junction, comes from the two 2019 photographs below, which identify national inventory 00558.

The [2012 view of the oratory](https://commons.wikimedia.org/wiki/File:Valletta,_Malta_-_panoramio_(4).jpg) records a camera near (507.02, −210.07) facing the symmetrical arch. The alignment is approximate. [Buildings of Malta, VAL 672 and 673](https://www.buildingsofmalta.com/valletta-triq-itteatru-lantik), June 2017, shows the neighbouring arch and a dark green gallery over a weathered door. The 2022 photograph shows repainted blue galleries, including the three-light projection with a circular panel above the oratory. [The Fratellanza oratory](https://emalta.com/chapels/Fratellanza-Valletta.html) has an [undated, front-on photograph](https://emalta.com/chapels/images/Fratellanza/Fratellanza1.jpg) showing the pale arch, metal door furniture, shop sign and small blue shutter. The model combines the recent paint with the older close-up of the Latin inscription. The knobs, garland, cross, radial fanlight bars and lantern all have physical depth.

[Matthew Mirabelli’s street photograph published by *Times of Malta* on 12 February 2025](https://timesofmalta.com/article/valletta-cafe-operating-illegally-restaurant-denied-permit-pa.1105053) identifies Gourmet Kafe and shows the neighbouring white shutters, green crates, postcard stand, red wraps on folding chairs, terracotta pots and black roadside posts. [The café sign close-up](https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/1e/74/6c/caption.jpg?h=1200&s=1&w=1200) confirms the unaccented lettering and number 103. [The blue doorway](https://img05.restaurantguru.com/r139-Gourmet-Kafe-exterior.jpg) and [an older green version](https://img05.restaurantguru.com/r595-exterior-Gourmet-Kafe-2022-10.jpg) show the little side window and scrollwork. The precise dates of these last three photographs are unknown. Their images are used only for reference. The model draws the café sign locally. The arrangement of tables describes a photographed appearance, without implying present occupancy or planning permission.

| Feature | Metres along the model wall | Approximate centre in game coordinates |
| --- | ---: | --- |
| St Joseph | 0.00 | 510.66, −221.55 |
| Carmelite oratory | 11.48 | 510.65, −210.07 |
| Gourmet Kafe | 15.04 | 510.65, −206.51 |
| Grocery | 20.67 | 510.64, −200.88 |

[The café](https://www.openstreetmap.org/node/10111346606) and [City Grocery Shop](https://www.openstreetmap.org/node/10114206781) were both checked on 16 October 2025 in the local map extract. Their pins fall about five metres inside the block. Projecting those pins perpendicularly onto the wall gives 6.73 and 15.00 m, which conflicts with the photographed order around the oratory. The model uses the oratory camera position and the visible spacing of the entrances. No legible shop name was verified on the grocery itself, so no lettering was invented. The heights of individual upper windows, the highest roof edges, the shop interiors, merchandise and the precise distance of each doorway from the corner remain estimates. Broad roof steps follow the 2018 survey.

## Photographs included in the walk

The files retain their original compositions. The model selects portions through texture coordinates. The projected adaptations retain the licence of their respective photographs.

| File | Photographer, date and licence | Use |
| --- | --- | --- |
| `cs-west.jpg` | [Nenea hartia, 4 December 2022](https://commons.wikimedia.org/wiki/File:Niche_of_St_Joseph,_Valletta,_Malta.02.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Upper and lower timber panelling and glass along West Street |
| `cs-row.jpg` | [Nenea hartia, 4 December 2022](https://commons.wikimedia.org/wiki/File:Niche_of_St_Joseph,_Valletta,_Malta.01.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Full street comparison, blue gallery panel above the oratory and small relief over the grocery |
| `cs-joseph.jpg` | [Pygar1954, 12 October 2019](https://commons.wikimedia.org/wiki/File:Nicpmi-00558-2_valletta_niche_st_joseph.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Photographic surface on the separately profiled robe, heads, child, sleeves and folded drapery |
| `cs-plaque.jpg` | [Pygar1954, 12 October 2019](https://commons.wikimedia.org/wiki/File:Nicpmi-00558-3_valletta_niche_st_joseph_plaque.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Perspective-corrected face of the tablet on the tapered plinth |
| `ot-priory.jpg` | [Björn S., 27 January 2012](https://commons.wikimedia.org/wiki/File:Valletta,_Malta_-_panoramio_(4).jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Small carved inscription between the paired pilasters |

## Local checks

An isolated Three.js fixture used the game’s wall coordinates, collision radius and terrain. It checked 460 centreline positions, sampled surfaces at 24 positions per metre on both axes, checked texture coordinates and finite geometry, and cast rays from the proposed viewpoints. No sampled obstructions were found at walking height. The actual street-level locations are estimates. The following poses are x, z, yaw and pitch in radians.

| View | Pose |
| --- | --- |
| Corner shrine | 507.35, −224.87, 0.785, 0.485 |
| St Joseph with the child | 508.77, −223.64, 0.834, 0.888 |
| Plaque | 508.65, −223.78, 0.834, 0.061 |
| Oratory and shops | 506.68, −214.30, 1.137, 0.210 |
| Oratory | 506.46, −210.10, 0.018, 0.350 |
| Café | 506.63, −208.38, 0.485, 0.125 |
| Grocery | 506.82, −202.58, 0.474, 0.092 |
