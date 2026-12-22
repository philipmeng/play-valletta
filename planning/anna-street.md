# Sant’Anna and the St Joseph steps

## Identifying the turn

Old Bakery Street, Strait Street and St Joseph Street meet the sloping part of [Triq Sant’Anna](https://www.openstreetmap.org/way/24463026) in that order. From Strait, the street appears to end against a tall wall. Just before it, the [narrow flight on Triq San Ġużepp](https://www.openstreetmap.org/way/445001006) turns downhill towards St Nicholas Street. The continuation [beyond St Nicholas](https://www.openstreetmap.org/way/983809642) is offset slightly to the north.

The decisive clue is the modern apartment block and line of cars across St Nicholas in the [downhill view](https://q-xx.bstatic.com/xdata/images/hotel/max1280x900/790036293.jpg?k=aefd0f23bef7f393d61c86d1e66162d2914ac95f24887516804033251ec90df1&o=&a=2237691). The [lodging listing](https://www.bedandbreakfast.eu/en/a/5nkc2f9ri0d3/3-st-annes-street) calls the property **3 St Anne’s Street**, as does the doormat. The map pin at 35.900561, 14.515508 is on the wall opposite the entrance. The door is on the right when travelling downhill. Both the upper balcony view and the [view from the landing](https://q-xx.bstatic.com/xdata/images/hotel/max1280x900/790036358.jpg?k=f4873bd9b4d83654d98c6d02a854d6e2f8a9ac54df5a7fec51bf075b7be32880&o=&a=2237691) confirm the side. The photographs have no reliable capture date. Their pixels are not included in the game.

- The [entrance](https://q-xx.bstatic.com/xdata/images/hotel/max1280x900/790036378.jpg?k=6e2f001c46ed8e4dc923cf5e8cfaed704210156ab4f4cfe3d5d0dff515f6ad1b&o=&a=2237691) has two sage leaves with three panels each, white pulls, a small letter slot, a dark tiled step, two wall lights and a number tablet. The model places the vestibule at x 789.47, near the centre of the level landing. The [downhill balcony photograph](https://q-xx.bstatic.com/xdata/images/hotel/max1280x900/790036353.jpg?k=19befeffa24063d25880d9cd7ab91b4139a8daeb84915b57d0842c8a21a22184&o=&a=2237691) shows the outdoor air conditioner, a sloping green translucent canopy and a slender white railing.
- The [uphill view](https://q-xx.bstatic.com/xdata/images/hotel/max1280x900/790036366.jpg?k=6e1af939a0b7a433b29523fb1716bcb86bd42032d3dec1bb57a2caf1a638ed93&o=&a=2237691) shows the low timber gate, pale blue reveals, dark ventilation grilles, utility boxes and elevated planters. The open white shutter, curved rail and ochre lintel at the top are on the opposite Sant’Anna wall. The [upper angle](https://q-xx.bstatic.com/xdata/images/hotel/max1280x900/790036313.jpg?k=b4f519095d8bb0a266f18c686f3bbac6e9a747c94a390df3192067392b87df6d&o=&a=2237691) confirms the design of the ironwork and shallow yellow shutters on the uninterrupted north face.
- The [Hair Beyond point](https://www.openstreetmap.org/node/11581977818), surveyed 30 July 2025 in the project extract, falls inside the large south block near the St Nicholas return. The project’s previous automatic placement had assigned it to the blank north wall. A blue entrance and a low black step are visible downhill from number 3. No readable business sign has been established at that door, so the reconstructed opening carries no invented shop lettering.

## Photographs in the renderer

The originals are unchanged. The code samples separate UV regions for window glass, timber, carved stone and the street inscription. Adapted photographic surfaces retain their respective licences.

| Key | Photograph | Author and date | Licence |
| --- | --- | --- | --- |
| an-joseph | [St Joseph Street street sign, Valletta](https://commons.wikimedia.org/wiki/File:St_Joseph_Street_street_sign,_Valletta.jpg) | No Swan So Fine, 27 June 2018 | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| an-evening | [Nachts sind die Straßen Vallettas wie leergefegt.](https://commons.wikimedia.org/wiki/File:Nachts_sind_die_Stra%C3%9Fen_Vallettas_wie_leergefegt._-_panoramio.jpg) | Martin Furtschegger, 13 September 2015 | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |

The night view is geotagged inside the lane at x 774.4, z −51.4. The tall end wall and projecting green cases opposite an iron balcony help identify the direction. Exact distances, daylight colours and the door sequence beyond the crop are estimates. The marble plaque has been placed on the St Nicholas return. Its source image has no precise camera coordinates. [Continentaleurope’s oblique Sant’Anna study](https://commons.wikimedia.org/wiki/File:Cultural_Buildings_in_Valletta_26.jpg) from 2 March 2017 also informed the stepped consoles and plain upper casements. Its EXIF horizontal uncertainty of 65 m prevents assigning individual doors to the upper or lower blocks.

## Model and checks

`annaStreet.js` handles 261426836 edge 1, 261426826 edges 2 and 3, 261426810 edge 3, 1473549041 edge 5 and 1473549042 edges 2 and 3. The other sides retain their respective builders. The linked U-shaped returns at the openings keep the existing collision perimeter. The 2018 Planning Authority surface model informed the relative roof steps. The upper storeys and the residential run between Old Bakery and Strait are reconstructions from local examples and the height survey. Door depths, drainpipe spacing and upper shutters on those stretches are estimates.

The isolated study used the actual street grade, façade frames, mesh batcher and collision code. It checked all 29 recesses from within the lane, the instance transforms, and 1,890 movement samples on three lines along the OSM centreline. Software depth views checked the sightlines without the separate road, stair or handrail model. The picket gate ends near x 786.55, z −42.15 to meet the stair rail.

| x, z | Yaw, pitch in radians | View |
| --- | --- | --- |
| 766.86, −86.90 | 1.318, 0.138 | Towards Strait |
| 772.47, −60.60 | 1.340, 0.484 | Green galleries towards the end wall |
| 789.03, −42.83 | 3.103, 0.226 | The stairs and bow balcony |
| 789.73, −43.87 | 1.722, 0.017 | No. 3 and twin lamps |
| 798.34, −45.25 | 2.289, 0.374 | Incised street sign |
