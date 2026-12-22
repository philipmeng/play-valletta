# West Street at Carmelite Lane

The two models follow the south side of Triq il-Punent, from Old Theatre Street to St Lucia Street. The first runs downhill for 36.17 m on way 730429486 edge 2. The second covers 28.47 m across the lane on way 1237330365 edge 2. All positions below refer to the simulation's local coordinates.

## How the doors were identified

[Carmelita’s own listing for 134 West Street](https://www.carmelitavalletta.com/property/carmelita/?lang=en-US) describes the conversion in 2019. Its [full façade photograph](https://cdn01.eviivo.media/images/d/1af18c5e897d6ee231e6b050b646776eaf35a7667a666b707152771ce3750241-b664fbc55a_v0_w1024xh0_rDEF.jpg) shows the burgundy double door and radiating ivory grille, pale surround, small brass sign and adjacent narrower green entrance. Two bottle-green galleries have five lights apiece and three raised panels each. Two limestone consoles carry the lower slab. The light-coloured surrounds of the first-floor sashes have small square returns and dentils. The upper pair have simpler projecting hoods and dark louvred shutters.

The owner [lists the maisonette separately at 135](https://www.carmelitavalletta.com/property/carmelita-maisonette/). The [oblique photograph of its open door](https://cdn01.eviivo.media/images/d/ce76d0c0cde7f556f8c18f47f79a984de805955935ba93a1614631d5742db171-f36171dfa2_v0_w1024xh0_rDEF.jpg) matches the iron scrollwork above the green leaves and shows the two low open shutters and diamond-pattern basement screens continuing to the corner. [The owner’s contact page](https://www.carmelitavalletta.com/contact/) confirms both addresses. The photographs are undated. The street models use original geometry and painted lettering based on these views. Neither image is bundled.

[OSM node 10111370817](https://www.openstreetmap.org/node/10111370817) projects to 31.34 m on the first edge. The model treats it as a point inside the building. The lower and upper gallery centres are at 31.54 m, the arched doorway at 28.31 m and the narrow door at 30.35 m. The plate has been redrawn between the doors. The green door is closed in the model, as in the full façade photo.

## The adjoining walls

At the Old Theatre end, [Angie Balzan’s 13 June 2020 night photograph](https://commons.wikimedia.org/wiki/File:Valletta_streets_-_Night.jpg) shows the pale return on the left, with a shallow cornice, vents close to the ground and two lines of shuttered windows. The model places no shops at that corner. The dark cases over the restaurant on the right are on the other side of the carriageway. [Buildings of Malta’s June 2017 VAL 674](https://www.buildingsofmalta.com/valletta-triq-ilpunent) confirms which side the tall green cases stand on. The game uses small perspective-corrected samples of the pale shutters from Balzan’s photograph, keyed `cw-west`, under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). That licence also applies to the projected samples.

The background of the maisonette photograph gives a second sightline across the lane. The wall starts with a barred vent, blind panel, small ochre gallery high on the corner, dark downpipe and a shallow timber box over the next door. Farther down are an open balcony, two lighter projecting cases and pots on the pavement. The photo gives a useful order for those details, but strong foreshortening and parked vehicles hide the sections closest to St Lucia Street. The last half of that wall and the middle of the higher block are inferred from the visible neighbours and the survey. The model assigns no additional business names or door numbers there.

## Alignment and checks

The first edge meets the adjacent Old Theatre model at +1.546 m with its projecting cornice near −0.71 m. The high side of the lane ends at −3.64 m. Both ends of the lower block meet the adjacent walls at −5.55 m. The middle roof follows the higher group of survey samples. These are simulation datums. Individual door widths, recess depth, heights and bay offsets are estimates.

An isolated Three.js check gave 135 backing hits for 15 openings, valid texture coordinates, finite vertex and instance data, and no walking-height obstruction at 35,469 locations sampled at 0.125 m spacing. The separate surroundings still need the combined scene test. Camera poses use x, z, yaw and pitch in radians.

| View | Pose |
| --- | --- |
| The near-blank limestone return opposite the green galleries | 508.68, −223.04, 2.865, 0.201 |
| Five-light galleries above 134 and 135 | 481.90, −227.10, 2.490, 0.449 |
| The brass plate between the two doors | 476.29, −225.07, 1.570, 0.134 |
| Looking down the next wall across the lane | 465.00, −225.48, 2.267, 0.434 |
