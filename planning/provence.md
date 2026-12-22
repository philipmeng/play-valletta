# Auberge de Provence and the National Museum of Archaeology

## Looking from the street

The poses are local `[x,z,yaw,pitch]` in metres and radians. Each pair looks from the pavement into a different part of the same frontage.

| Subject | Establishing view | Closer view | Photo keys |
| --- | --- | --- | --- |
| Melita Street and the western shops | `[243.02,2.47,-.65,.493]` | `[256.53,2.95,-1.368,.20]` | `prv-angle`, `prv-shops` |
| Museum portal, ramp and heraldry | `[272.14,6.04,-1.514,.55]` | `[273.58,1.18,-1.751,.30]` | `prv-portal`, `prv-carving` |
| Looking back from Carts Street | `[298.98,3.83,-2.676,.50]` | `[297.42,2.25,-1.57,.28]` | `prv-east`, `msh-festa`, `ko-carts` |

## Footprint and integration

The model spans the 47.867 m of [OSM way 31233115](https://www.openstreetmap.org/way/31233115) edge 1 **and** the 4.991 m of [540662452](https://www.openstreetmap.org/way/540662452) edge 5. Both oblique street views put the last shop under the same upper order and massive stone corner. Stopping the façade at the cadastral seam would separate Solaris from the building. The museum arch aligns to [node 11581596997](https://www.openstreetmap.org/node/11581596997) near x272.71. The corner fronts span x247.96–300.81. The main door is consequently a little off the geometric midpoint.

Call `provence(w,face(1),face(0),16.77,end)` once for 31233115, where `end` is the full street frame of 540662452 edge 5. Trace the sorted `[u,width,depth,height]` rectangles into the two shells. Use `provenceCuts()` for 31233115 e1, `melitaCuts()` for e0 and `provenceEastCuts()` for 540662452 e5. Close each rectangle above the lintel, retaining the original street boundary for collision. Omit other elevations on those three edges and the first 12.18 m of 540662452 e6. The model supplies a tall return above the lower Carts shell. Keep the opposite corner’s green timber gallery on its own lot.

The local surface model supports a high, narrow roof with a longitudinal ridge about 2.2 m above the eaves. The lower adjacent roof starts near the cadastral boundary. Street photographs show the high cornice continuing to the corner. The simulated roof datum is +16.77 over a street at −1.60, with the gable, pediments and parapet modelled separately. Bay widths, moulding profiles, shutter angles and relief depth are visual estimates. The plain openings around the two returns are less certain, especially uphill on Carts Street.

## Evidence for the entrance and shops

[Heritage Malta](https://heritagemalta.mt/explore/national-museum-of-archaeology/) identifies the museum in the auberge. Page 2 of its [17 November 2025 access statement](https://heritagemalta.mt/app/uploads/2025/11/DAB-NMA-Access-Statement-17th-November-2025.pdf#page=2) shows a metal ramp arriving from the left, white landing rails, a dark green open door, curved fanlight, plaque, glazing and reception. The older frontal photograph shows the two low steps and plinths. The reconstructed entrance gives a sightline into a closed, shallow vestibule. Walking through the museum or up the portable ramp is outside the scope of this street model.

| From Melita toward Carts | Identification and limits |
| --- | --- |
| 289, 288 | [Epic’s own address](https://www.epic.com.mt/epic-stores/) and [Artisans Centre](https://wanderlog.com/place/details/8068321) agree with the shop order and visible 288 in the 2025 photographs. The latter is shuttered on 31 January and open on 3 February. The model shows the open display. The separate Epic TV window and neighbouring Melita opening follow the corner photo and [node 12766777934](https://www.openstreetmap.org/node/12766777934). |
| 287, 286 | The projecting red Hard Rock sign, Rock Shop poster and white Kipling lettering are visible together in January 2025. The numbers follow the surrounding sequence. [Design Dispatch, 19 August 2024](https://designdispatch.mt/hard-rock-cafe-merchandise-store-in-republic-street/) documents the Republic Street merchandise shop. The Pandora blade is across the street, so old shop points alone would misplace it here. |
| Central entrance | Four columns, empty niches, the balcony, paired columns above and three projecting pediments distinguish it from the adjacent arches. The red Heritage Malta banner and Maltese flag follow the 2025 street views. Seasonal garlands and the earlier exhibition banners are omitted. |
| 284, 283 | Parfois and Peacocks are legible in [Continentaleurope’s view of 19 April 2016](https://commons.wikimedia.org/wiki/File:Auberge_de_Provence.jpeg). [Matthew Axiak’s 21 September 2020 view](https://commons.wikimedia.org/wiki/File:Auberge_de_Provence,_Valletta_001.jpg) also shows the eastern sequence. These two name boards preserve a documented appearance. Their continued tenancy in 2025–26 is unverified. Numbers follow the sequence. |
| 282, 281 | [Häagen-Dazs](https://www.haagen-dazs.global/en-mt/mt-60/lavalletta/la-valletta) lists 282, where the 2016 image shows Coffee Garden. The current fascia and counter are interpretations. [Solaris](https://www.sunglasses.mt/pages/privacy-policy) lists 281 and its sign appears against the final pier in the 2013 and 2025 views. |

Shop depths, glazing, shelf stock, small fittings and the interior light beyond the threshold are representative. No access to the interiors is implied.

## Photographs and rights

The five new JPGs are unchanged Wikimedia Commons 1920-pixel-wide renditions. The program projects selected areas onto individual meshes and uses separate geometry for stone and joinery. The two shared images retain their existing registrations. The linked files give the authors’ notices and original resolutions.

| Local key | Author, date and licence | Use |
| --- | --- | --- |
| [prv-angle](https://commons.wikimedia.org/wiki/File:Valletta_Zajazd_Prowansalski.jpg) | Andrzej Otrębski, 3 February 2025, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Rustication, Epic blade, side window, signs and Melita return |
| [prv-shops](https://commons.wikimedia.org/wiki/File:Valletta_Triq_ir-Repubblika_1.jpg) | Andrzej Otrębski, 31 January 2025, CC BY-SA 4.0 | Rock Shop poster, arch, projecting sign and Heritage Malta banner |
| [prv-east](https://commons.wikimedia.org/wiki/File:Auberged_De_Provence_-_Full_fa%C3%A7ade.jpeg) | Continentaleurope, 19 April 2016, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Upper glazing at the eastern pier, window hoods and shutters |
| [prv-portal](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika_-_Auberge_de_Provence_03_ies.jpg) | Frank Vincentz, 10 March 2013, CC BY-SA 3.0 | Fanlight, recessed niches and commemorative tablets |
| [prv-carving](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika_-_Auberge_de_Provence_04_ies.jpg) | Frank Vincentz, 10 March 2013, CC BY-SA 3.0 | Two sculpted panels, paired columns, ironwork and glazing |
| [ko-carts](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika_22_ies.jpg) | Frank Vincentz, 10 March 2013, CC BY-SA 3.0 | Mezzanine and curving stone trim over the last arch |
| [msh-festa](https://commons.wikimedia.org/wiki/File:Festa_banners_in_Valletta.jpg) | Wittylama, 13 July 2025, CC BY-SA 4.0 | Solaris shop sign on the approach to Carts Street |

## Local checks

An isolated reconstruction used the game’s actual frames, terrain, mass extrusion, batching and ray casting. All 11 recesses have closed thresholds. At 1.823 m above grade, the two probes on each opening hit opaque backing between 1.344 m and 5.710 m from a point 0.4 m outside, within the specified cut depth plus 0.6 m. All seven photo keys produced finite, non-degenerate UVs within their images. The six camera points passed the district boundary and collision checks against the local model and the prior core collider snapshot. At 11 cm spacing there were no obstructions in x248–301, z−1.06 to +4.65. The two passing pedestrian lines were also clear.
