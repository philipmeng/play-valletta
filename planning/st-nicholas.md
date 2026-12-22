# From Ardnael to the St Nicholas Street galleries

In [Valletta on Foot](../walk/README.md), choose **City map → St Dominic and St Nicholas loop** or open `?walk=st-nicholas`. The 334.16 m walk starts at Ardnael Filigree and returns to the same pavement in 19 stages. It passes [the Oyster Grotto, the shrine and St Dominic’s Basilica](dominic-street.md), crosses to St Nicholas Church and returns to Republic Street past [White Bridge](republic-shops.md). Move at any time to leave the guide. The house numbers are searchable under **Street details**.

## A camera position and two elevations

[Panek’s photograph at 121](https://commons.wikimedia.org/wiki/File:121_st_nicholas_street_valletta.jpg), 14 May 2025, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), looks towards Marsamxett. The heading in the file is 300°. The enamel plaque and the kerb on the right identify the doorway side of the street. The mark sits left of the cream door when viewed from across the road. The first-person view uses a slightly wider lens and stands a few paces farther back to keep the plaque and the near vehicle in frame.

* Open `?view=st-nicholas-street` and face down the street. Past the iron railing are brown, salmon, grey, blue and cream projecting rooms. The brown room has a condenser and a flowerpot beside it. Look for the iron guards over the lower windows and the diagonal white bars on the narrow grey balcony.
* Open `?view=nicholas-doorway&near=1` to see the number, letter box, bells and overhead grille. Use the place name to inspect the full photograph or the **Doorway at 121** crop.

The [building model](../walk/src/nicholasStreet.js) samples the original [4,608 × 3,456 image](../walk/public/sn-121.jpg). Separate perspective maps cover the fronts, narrow sides and lower panels. Glass, timber, hoods and brackets are separate geometry. Details in deep shade receive a local exposure correction in the renderer. The source file is unchanged. Photographic adaptations retain CC BY-SA 4.0.

## Placement and limits

The two street edges follow [way 261426806](https://www.openstreetmap.org/way/261426806) and [way 261426808](https://www.openstreetmap.org/way/261426808), © OpenStreetMap contributors. The initial study covered 48.52 m on the west wall and thirteen bays across the road. The next pair of façades continues to Merchants Street. The near and far vanishing lines, the number and the spacing between openings guide the reconstruction. Upper openings, doors obscured by vehicles, the side and rear faces of the joinery and relative heights at the far end are inferred.

The [kerb and cushion profile](../walk/src/nicholasPlan.js) follows the same slope used by the player. The raised pavement tapers at both junctions. A second cushion is placed at [the mapped bump on Republic Street](https://www.openstreetmap.org/node/12430713090). Its markings and dimensions are estimated from the St Nicholas Street photograph.

The short [utility vehicle](../walk/src/utilityCar.js), motorcycle and small cars reconstruct the arrangement on that day. Their dimensions, unseen sides and exact positions are approximate. The street can be walked in either direction. The parked vehicles have physical boundaries and no personal registration numbers are reproduced.

## The second half of St Nicholas Street

[Panek’s uphill view](https://commons.wikimedia.org/wiki/File:St_nicholas_street_valletta.jpg) was made on 14 May 2025, three seconds before the view at 121. The [unaltered original](../walk/public/sn-uphill.jpg) and its mapped details retain CC BY-SA 4.0. At `?view=nicholas-uphill` the two bowed balconies and glazed devotional case are on the right. [The west wall](../walk/src/nicholasClimb.js) separates the two iron bows, adds the drying lines, and places a turquoise arch next to a shutter. [The east wall study](nicholas-lower-east.md) identifies the curved grille, projecting glazed rooms and street furniture opposite. Looking uphill, the two fronts converge at [Jeff’s Pastizzeria and St Nicholas Church](dominican.md).

Four parked cars reproduce the spacing along the western side, leaving the centre lane and eastern pavement passable. The delivery vehicle obscuring the hill is omitted. The vehicles hide a number of lower panels and steps. Door widths, roof divisions, concealed openings and some paint colours are reconstructed. No identity is inferred for any hidden premises.
