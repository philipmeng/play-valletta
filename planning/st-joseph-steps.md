# From St George’s Square to the St Joseph Street steps

Open `?walk=st-joseph` for 666.49 m with 57 stops. After the shops at Ġugar, White Bridge and Hollywood the walk follows the last houses of Republic Street to St Sebastian Street. At the old museum gate, turn back towards the white and ochre corner house and descend to Il-Fossa. The route returns to Republic Street by Triq it-Turġien. Leave the guide at any point to explore the terrace and the passage towards Boat Street.

Across the square, `?walk=exam-centre` is a 241.29 m loop with 12 stops. Pass the two halls, the Iermu bus stop and the examination centre sign. Turn into Merchants Street and return along the lane by the school. Service passages are open for exploration in the model. Real access may differ.

## Compare the street views

| In the game | Details to look for | Evidence |
| --- | --- | --- |
| `?view=elmo-fanlight` | The white wall, barred fanlight, arched opening, blue-grey door and edge of the next shutter | The [property photograph of 171](https://luxury-2bedroom-house-with-large-back-yard-rabe1-2.maltahotel24.com/data/Photos/1080x700w/17519/1751934/1751934841.JPEG) has a file date of 1 March 2026. The [higher resolution exterior](https://a0.muscache.com/im/pictures/prohost-api/Hosting-1567955491659537923/original/93702a0d-861b-4f2a-9871-9abdfc60659d.jpeg) has no confirmed capture date either. |
| `?view=elmo-dark-galleries` and `?view=elmo-terrace` | Paired and stacked galleries, the blocked arch between the houses, the balustrade and an open sunroom window | [Buildings of Malta, April 2018](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/f829f20b-a1b1-4608-9e2a-d3bbfb73ea26/2%2BVAL%2B881%2B882%2B%28ss%29.jpg), an April 2017 detail and [the view from the fort](fort-homes.md) in June 2015. |
| `?view=joseph-corner` and `?view=joseph-landing` | The rail turning above the vaulted balcony, round-headed opening on the top floor, flower boxes, terracotta pots and the first steps | [St Elmo Place, 6 October 2017](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_St._Elmo_Place_01.jpg). The game camera stands about 1.3 m to one side of the geotag to clear the planting. |
| `?view=joseph-balconies` | Iron rails, flat stone panels, shallow arches and the staggered roofline facing the French Curtain | [Panorama from the upper terrace, 6 October 2017](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_St._Elmo_Place_-_French_Curtain_-_360%C2%B0_panorama_02.jpg). The parapet hides most of the lower doors. |
| `?view=old-museum` and `?view=curtain-passage` | The old entrance grille and the arch below the long wall | The [St Sebastian Street study](sebastian.md) compares December 2015 images with the panorama. The fort interior is outside this walk. |
| `?view=exam-stair` and `?view=exam-centre&near=1` | The handrail, folding gates, barred window and sign | The [Examination Centre study](elmo-flats.md) uses 2017, 2024 and [July 2026 photographs](https://cdn-attachments.timesofmalta.com/48c86ac6c57d7e753d447407aa3f1036379b52a7-1783523101-6d542dae-960x640.png). The proposed conversion to a performing arts centre is outside the reconstruction. |

## The change in level

The upper terrace and the lower parking area share an edge on the plan. The [2018 aerial view](https://malta.coverage.wetransform.eu/wms/ortho_2018/ows?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&CRS=EPSG:32633&BBOX=456350,3973080,456495,3973225&WIDTH=1480&HEIGHT=1480&FORMAT=image%2Fpng) and [2018 elevation grids](peninsula.md) show a retaining wall. Samples across it are roughly 8–9 m and 17 m above sea level. Farther along the street the difference is smaller. The [grade profile](../walk/src/josephGrade.js) now separates the levels, following the wall around its return. The [masonry and ironwork](../walk/src/josephSteps.js) use the same line as the collision boundary.

The mapped [steps](https://www.openstreetmap.org/way/983809641) connect the lower street to the planted landing. The measured run in the model is 9.70 m for a rise of about 6.37 m. The simulation uses 37 treads with staggered stone joints and handrails on both sides. The count and individual dimensions are estimates. Movement uses a smooth slope under the nosings so the camera stays steady on the descent.

The [houses](../walk/src/josephHouses.js) follow both returns of [the block](https://www.openstreetmap.org/way/1335597174). The relative placement of the visible upper windows and balcony supports comes from the two October 2017 views. Thresholds behind the wall, the backs of the houses, colours in deep shade, street furniture and parking occupancy are approximate.

## Sources and reuse

The two October photographs by Txllxt TxllxT and the adapted surfaces are [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The stair slabs reuse patches of [Martin Furtschegger’s North Street photograph](https://commons.wikimedia.org/wiki/File:Triq_il-Tramuntana,_Valletta_-_panoramio.jpg), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). The [photo register](street-photo-sources.json) includes the bundled files and individual credits. The listing, catalogue and press photographs are linked for comparison only.

The street, retaining wall and parking outlines are © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL. See ways [979410496](https://www.openstreetmap.org/way/979410496), [261426817](https://www.openstreetmap.org/way/261426817), [261426839](https://www.openstreetmap.org/way/261426839) and [261426791](https://www.openstreetmap.org/way/261426791). Orthoimagery and elevation data © Planning Authority, Malta, 2018, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The Iermu stop is listed on [Malta Public Transport route 133](https://www.publictransport.com.mt/route/133/).
