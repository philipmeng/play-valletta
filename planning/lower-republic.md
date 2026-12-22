# Down Republic Street from St George’s Square

**Lower Republic** follows 218.28 m of pavement in the model. It starts near the west entrance to St George’s Square, passes the palace, crosses Archbishop Street and continues through St Christopher Street to St Dominic Street. Leave the guide at any point. Either cross street leads back to the existing walk via Strait Street. The Society of Arts building is visible across the junction. The [full descent to Fort St Elmo](peninsula.md) continues for another 352 m.

Select **City map → Street details → Lower Republic Street** for the shop and building viewpoints. Select the place name to see the dated source photographs. **Closer look** moves to a second point on the pavement. The four street frontages cover about 260 m across both sides of Republic Street. The original block study added twenty photos, including three by Panek from May 2025 and two by Kazuo ota published in January 2025. Other views predate those. The shop interiors and some tenancies are estimates. The bakery at 58 now follows the operator’s November 2024 views. Its [walkable side street](republic-lombard.md#the-cake-box-at-the-archbishop-street-corner) adds a 2017 photo of the café terraces. Continue past St Dominic Street for the [March 2025 views of Ardnael](ardnael.md).

## Two blocks, four frontages

| Section | Evidence and remaining limitations |
| --- | --- |
| North from Archbishop Street | [The bank, Ministry, Sphinx and Casa Gaspe](republic-bank.md). The address sequence is mapped. The corner bank also uses the January 2025 photograph of the square. The Sphinx counter and shutters follow undated visitor photographs. The 2017 views resolve the entrance and first gallery at 229. Its present use and upper floors remain uncertain. |
| South from Archbishop Street | [The Cake Box, Da Pablo, La Borsa and Palazzo Spinola](republic-lombard.md). Panek’s 2025 image resolves the Chamber balcony. The bank entrance follows the photographed number 67. The bakery room dimensions, changing displays and intermediate tenants remain less certain. |
| South from St Christopher Street | [Messina Palace, Atilem, the jeweller and Casa Rocca Piccola](republic-casa.md). The green gallery turns around the intersection. The café and palazzo have recessed entrances. Shop displays, furnishings and some door positions are inferred. |
| North from St Christopher Street | St Catherine’s monastery and church, followed by the Toy Museum. These models have individual stone profiles, grilles, portals, canopy and timber work. The evidence is listed below. The [blue portal at 224](toy-front.md) follows a June 2025 view. The office and museum reflect older images. Some obscured openings remain estimates. |

## The north side of the descent

| Image | How the image is used |
| --- | --- |
| [Panek, 14 May 2025](https://commons.wikimedia.org/wiki/File:Klasztor_na_rogu_ulic_republiki_i_sw_krzysztofa.jpg) | The monastery’s street corner, closed first opening, banner, screened windows and capitals. |
| [Frank Vincentz, 8 March 2013](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika_-_Monasteru_Santa_Katerina_03_ies.jpg) | Split pediment, grey jambs, carved panel and door. The [oblique photograph](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika_-_Monasteru_Santa_Katerina_02_ies.jpg) sets the order of the openings. |
| [Continentaleurope, 2 March 2017](https://commons.wikimedia.org/wiki/File:Cultural_Buildings_in_Valletta_35.jpg) | The church’s concave wings, grilles and carved crest. Horizontal control lines on the original are mapped to a curved surface. Stone stair rails and doorway projections cast separate shadows. The [later article](https://timesofmalta.com/article/augustinian-sisters-celebrate-feasts-lady-st-catherine.1119828) uses the same earlier framing, so it adds no new capture date. |
| [Hanging sign](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika222Toy_Museum_01_ies.jpg) and [Toy Museum entrance](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika222Toy_Museum_02_ies.jpg), Frank Vincentz, 8 March 2013 | The sign hangs perpendicular to the street. The canopy, gallery, flowerpot and entrance are distinct parts. The photos establish the appearance in 2013. A recent matching straight-on photograph was unavailable. |
| [Palazzo de La Salle in 2020](https://commons.wikimedia.org/wiki/File:Palazzo_de_la_Salle,_Valletta_001.jpg), [2013 entrance](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika219Palazzo_De_La_Salle_01_ies.jpg) and [2016 corner](https://commons.wikimedia.org/wiki/File:Palazzo_De_La_Salle_10.jpg) | The circular grille, shutter spacing and gallery in the continuation seen from the last crossing. [Malta Society of Arts](https://artsmalta.org/spaces/) describes the premises. |

The [asset register](street-photo-sources.json) includes the author, source, licence and SHA-256 of each file. [Sources and data](../walk/public/sources.txt) and the same credits in the portable edition accompany the game. Projections select the photographed architectural details in the mesh. They leave the source files intact. The two café photos use the Unsplash License. The Commons texture adaptations keep their individual Creative Commons terms.

## Measured inputs and estimated heights

- The [building extraction script](build_streets.py) retains 196 original rings. The additional 13 include the Casa and its enclosing wing, the north-side convent group and the enclosing street walls at the new perimeter. Data from 16 December 2026, © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via Geofabrik, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The [model outline](../walk/src/centreMap.js) joins the attached palace wings and closes the private courtyards. Some outer walls use land-use outlines.
- The Malta Planning Authority [terrain](https://portal.data.gov.mt/dataset/digital-terrain-model-2018/resource/ae75c703-caff-4d98-bb7e-e71e598ac706) and [surface](https://portal.data.gov.mt/dataset/digital-surface-model-2018/resource/8ce8c70d-a54d-49e7-9e19-86dc5aae4fcd) products use the 2018 survey, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The second study window spans E 456005–456365 and N 3972730–3973050 in EPSG 32633. The 5 × 5 pixel medians at 5 m stations are sampled in each raster’s own coordinates. Both street profiles fall from about 41 at Archbishop to 36 at St Christopher and 28 at St Dominic.
- [Street grades](../walk/src/lowerGrade.js) smooth those quantised values and tie into the existing level of the palace square. The model uses an estimated 13 m fall over this section. The absolute datum and the lidar returns at individual doors are unverified. Shallow stone treads follow an eased walking surface. Kerb heights, vehicle positions, building depths and the subsidiary streets are interpretive.
- The two samples can be requested again from the [terrain service](https://malta.coverage.wetransform.eu/dtm_1m_2018/ows?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=dtm_1m_2018&SUBSET=E%28456005,456365%29&SUBSET=N%283972730,3973050%29&FORMAT=image%2Ftiff) and [surface service](https://malta.coverage.wetransform.eu/dsm_1m_2018/ows?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=dsm_1m_2018&SUBSET=E%28456005,456365%29&SUBSET=N%283972730,3973050%29&FORMAT=image%2Ftiff). SHA-256 of the study responses follows.

```
680e7cab1a5881e6422ac02b7ef803d48d6b6e13b5ca850b819e8e6f197922c7  DTM
4c425c3a61bcf3cd9c9762d3ac246a0642c988bfe397d49d4bd0a54825bd5873  DSM
```

## Walking checks

Run `npm test` from [walk](../walk). The checks follow the new route in both directions at 8×, exercise jumping uphill and downhill, probe the corner walls and both recesses, and test the approach and close view of every stop. A separate flood fill covers about 58,640 m² of connected public space on a 0.5 m grid in the model. The two new street loops also pass with normal player movement.
