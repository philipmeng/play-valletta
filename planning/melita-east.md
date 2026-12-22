# From Gambrinus to the St John’s Square arcade

OSM [730430041](https://www.openstreetmap.org/way/730430041) turns from Melita Street into St Zachary Street. Edge 0 is 21.567 m, increasing towards St James. Edge 7 returns 71.04 m to Melita from the co-cathedral. When walking east towards the church, this model is on the right. The St James return and the Merchants Street shops occupy different façades.

## What could be matched

- [Buildings of Malta, Triq Melita, VAL 1871 and 1872, May 2024](https://www.buildingsofmalta.com/valletta-triq-melita) show two distinct balcony groups. Above Gambrinus and KIRPO are three pale stacked galleries flanked by rounded white railings. Enlarging the original resolves the fourth letter as P. The ground floor under the second group has a silver crown, E Maistre Stationer and [J Agius & Bros, 163](https://agiuswatches.com/) with a projecting Seiko blade. The first gallery has closed pale shutters, the next one is dark, and the upper one is light. Slim metal balconies flank the boxes on deep stone supports. Lettering follows the photographed period. The photographs do not prove every current tenant.
- [Gambrinus](https://restaurantguru.com/Gambrinus-Valletta) and a [direct photograph of its doorway](https://img3.restaurantguru.ru/w550/h367/r9c1-Gambrinus-design-2025-08-14.jpg) resolve the bay at 158, its amber timber, the black EST. 1919 board, cameras at both corners, red alarm, off-centre glass door, grilles, snack window and projecting lamp. The filename includes 14 August 2025, with capture date unconfirmed.
- [Buildings of Malta, Triq San Żakkarija](https://www.buildingsofmalta.com/valletta-triq-san-zakkarija). VAL 1929 and 1931, May 2025, look from Melita down the street. They show a Swiss Watch Club plaque on the café corner, a rolled shutter, a no-entry plate for electric mini cabs, dark metal lamps with bowl diffusers, a deep raised gallery and the coffee blade farther down. VAL 980 and 1590, May 2019, show the stepped pale and dark galleries, the scalloped green blind at [Reno’s](https://restaurantguru.com/Renos-Cafe-Valletta) at 10 and the two tilted flagstaffs. VAL 1800, April 2024, shows the broad brown gallery at 19 between round metal railings. [The consular office at 18](https://certifikati.identita.gov.mt/en/Certificate/Types) and [Gollcher at 19](https://www.walleniuswilhelmsen.com/where-you-find-us/offices-and-agents) corroborate the order. Door positions at 18 use the mapped consular point. The other entrance axes, flag shapes, case contents and interval between these two addresses are reconstructed. Unconfirmed signs have been omitted.
- [Txllxt TxllxT, 8 October 2017](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_St._John%27s_Square_-_Monument_to_Enrico_Mizzi.jpg) and [CAPTAIN RAJU, 8 September 2020](https://commons.wikimedia.org/wiki/File:Monument_of_Enrico_Mizzi_in_2020.01.jpg) show the last part of the return in the gap behind the bust. Ground rustication, stone consoles, short balustrades, a darkened attic band and shuttered windows align to the adjacent arcade. Its visible three-bay rhythm is carried around the corner where the photographs are oblique.

The only architectural samples used from another building are small pieces of reflected light in the glass from the existing [msh-tiffany photograph](https://commons.wikimedia.org/wiki/File:Valletta_kamienica_Triq_ir-Repubblika.jpg), Andrzej Otrębski, 31 January 2025, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Other photographs were viewed for reference. The signs, metalwork, windows, gallery frames, displays and cloth are rendered independently.

## Geometry and checks

The existing model uses a single +15.55 m shell. The 2018 DSM and DTM difference along the Melita face suggests roughly 16–18 m above the pavement, with a clear step near z = 71. Added caps reach +18.806 and +20.465 m over the two groups. Varying roof levels follow the survey through Zachary to a +18.4 m return facing the square. Lower survey readings around x = 280–287 remain limited by the continuous base shell. Wall thicknesses, exact setbacks and colour are inferred. The retail displays are shallow stage interiors.

`melitaEastCuts(id,e)` yields seven and 23 sorted [centre, width, depth, height] recesses on edges 0 and 7 respectively. Keep the original perimeter fences and the independent edge 3 cuts. `melitaEast(w,face,id,e,top)` replaces each whole elevation. The opening nearest the square starts at u = 1.376 m. Checks of the isolated model covered both thresholds and the centre at several eye heights, with 450 rays across the recesses and 1,533 allowed pedestrian positions. The signs and light brackets stay above head height.

| Place | Approach [x, z, yaw, pitch] | Second view |
|---|---|---|
| Gambrinus | [241.42, 59.16, .863, .446] | [241.28, 62.79, .016, .352] |
| Stationer and watchmaker | [241.35, 73.28, .627, .373] | [242.06, 80.639, −.541, .563] |
| Zachary entrance | [240.721, 58.62, .084, .18] | [247.317, 57.261, .844, .57] |
| Offices and square | [302, 57.44, 1.81, .275] | [316.89, 57.69, 2.744, .48] |

## Joining St James and St Zachary

The [side wall of St James](../walk/src/jamesSide.js) continues from J. Agius & Bros. [The 2014 corner photograph](https://commons.wikimedia.org/wiki/File:St_James%27s_church_Valletta.jpg) establishes the deep pilasters and iron grilles. The [2025 front view](https://commons.wikimedia.org/wiki/File:Valletta_kosciol_sw_Jakuba.jpg) ties them to the Merchants Street cornice. The [heritage account](https://timesofmalta.com/article/one-world-protecting-the-most-significant-buildings-monuments-and.217981) identifies the walled-up side entrance. The carved surround remains visible without a false opening. The count and shape of the small vents are reconstructed.

On St Zachary, the worn blue door has been placed opposite the bowed gallery using the two camera bearings. See [the evidence and remaining uncertainty](zachary.md#the-opposite-door-and-the-arcade).
