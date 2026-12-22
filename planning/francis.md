# St Francis of Assisi and the friary, Republic Street at Melita

## What is where

The [church directory](https://www.quddies.com.mt/churches/368/San-Frangisk-t-Assisi/Valletta) locates San Franġisk t’Assisi on Republic Street. [The inventory cross-reference](https://www.wikidata.org/wiki/Q7593098) identifies NICPMI 00567. The corner statue, the plaque on the friary entrance, the crest and the consecutive street photos distinguish this from St Barbara on the other side of Republic Street.

The OSM ring of 33808115 gets the corner and the descending Melita Street wall. The church front continues about 2.72 m to the west across the drawing boundary onto 730430040 e5. The two forms share an architectural composition. The narrower friary door and the belfry are on that second plot. A combination of the existing 2018 surface survey and the slight return visible between the two fronts puts the axis of the main church near x231.70 and the friary near x222.24. The simulated eaves are at 14.2 m, the nave vault peaks at about 17.3 m, and the upper belfry reaches 24.54 m. The crossing uses the existing lantern at approximately (232.64, −34.20). All heights are in the simulation datum. The surveyed high points constrain the envelopes, with the exact subdivisions and bell position inferred from street photographs.

## Directly studied images

The five bundled images are unmodified Wikimedia Commons previews. Source coordinates are applied in the mesh, including the arch outlines, relief contours, individual door fields and curved surfaces of the figure. The permanent fabric takes priority over temporary festival decorations, strings of lamps and plantings.

| Asset | Photographer and date | Use |
| --- | --- | --- |
| [frs-francis](https://commons.wikimedia.org/wiki/File:Valletta_kosciol_sw_Franciszka.jpg) | Andrzej Otrębski, 3 February 2025, CC BY-SA 4.0 | Present pale façade treatment, grilles, recessed walnut doors, carved capitals, Latin tablet and two high arched lights on the return. The older large text board is absent here. |
| [frs-carafa](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika-Triq_Melita_-_Church_of_St._Francis_of_Assisi_05_ies.jpg) | Frank Vincentz, 10 March 2013, CC BY-SA 3.0 | The crowned arms, separately raised centre shield, moulded rectangular surround, interrupted profiles and oculus. |
| [frs-saint](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika-Triq_Melita_-_Church_of_St._Francis_of_Assisi_01_ies1.jpg) | Frank Vincentz, 8 March 2013, CC BY-SA 3.0 | The folds of the habit, hands, face, hood, twisted shafts and small escutcheon. The hem is inferred behind flowers, and the backs of the arms and robe are simplified. |
| [frs-friary](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika-Triq_Melita_-_Church_of_St._Francis_of_Assisi_06_ies.jpg) | Frank Vincentz, 10 March 2013, CC BY-SA 3.0 | The friary’s grey double leaves, raised crosses, pierced fanlight, small sign and crowned insignia at the head of the doorway. |
| [frs-melita](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Republic_Street_-_View_along_Church_of_Saint_Francis_of_Assisi_into_Melita_Street_-_Statue_of_St._Francis.jpg) | Txllxt TxllxT, 6 October 2017, CC BY-SA 4.0 | Moulded pedestal strip, slope, cabinets, handrail, high lunettes and piers. The last third of the wall is foreshortened. Details there are approximate. |

Additional checks used [Frank Vincentz’s belfry close-up of 10 March 2013](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika-Triq_Melita_-_Church_of_St._Francis_of_Assisi_08_ies.jpg), [the wider statue study of 8 March 2013](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika-Triq_Melita_-_Church_of_St._Francis_of_Assisi_01_ies.jpg) and [the statue on 17 March 2022](https://commons.wikimedia.org/wiki/File:220317_San_Frangisk_R1.jpg). The inscription reads “STIGMATA D.N. CHRISTI / IN CORPORE MEO PORTO”. The small iron railing follows the simulated street grade, which has a longer plateau at the corner than the 2017 photo suggests.

## Towards the band club

[Buildings of Malta’s Republic Street collection](https://www.buildingsofmalta.com/valletta-triq-irrepubblika-20172021) gives complementary views in [VAL 983, May 2019](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/1619628164872-DK86R8X4458KHVGPD2N7/1+VAL+983+%28ss%29.jpg), [VAL 1429, June 2017](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/df4e0b13-70e4-4b5c-ad48-460f0e63a9ae/3+VAL+1429+%28ss%29.jpg) and [VAL 1593, May 2019](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/53c4edad-1644-4615-a81d-360f873cfcfa/3+VAL+1593+%28ss%29.jpg). These are visual references only. They show a stone balustrade above the friary doorway, an iron balcony and a bowed upper railing immediately to its left, then three stacked green timber galleries with red-brown drip caps, before the taller curved band-club gallery. The work on 1245618266 e1 starts at u=3.72 m to retain the existing band-club corner.

The Weekend Max Mara sign is visible in the May 2019 view and the [retailer directory confirms 293 Republic Street](https://store.weekendmaxmara.com/it/malta/la-valletta). The neighbouring fascia is left unlettered. The store displays, unseen rear wall finishes and the portions of the top storeys hidden by perspective are plausible reconstructions. The exhibit materials borrowed for the windows represent glass and joinery only.

## Integration and checks

Call `francis(w,face,id,edge,top)` with full frames. `francisCuts(id,edge)` supplies sorted rectangular reveals using the same [u, width, depth, height] form as the central shell. The church has one on 33808115 e1, the convent and shop have two on 730430040 e5, and the green gallery house has one on 1245618266 e1. Keep the existing entrance cuts on 730430040 e1. The diagonal statue base and green cabinet each have one tagged collider.

An isolated run with the actual rings, world helpers, ground and equivalent cut geometry checked all five UV sets, mesh attributes, fitting instances, door rays and four corner projections. It found no opaque intrusions in 2,741 allowed positions sampled to 2.19 m high. Minimum centre-strip sight depths were 0.778 m at the church, 0.671 m at the friary, 2.025 m in the boutique and 1.265 m at the adjoining shop. This check omits unrelated street furniture and leaves the full assembled walk to the integration pass.

| Subject | Ray-checked approach [x,z,yaw,pitch] | Detail |
| --- | --- | --- |
| Church and Carafa arms | [239.061,5.848,−2.2949,.511] | [232.1,3.56,−1.6342,.252] for the doorway or pitch .975 for the crest |
| Corner of Melita | [241.694,2.051,−2.2307,.368] | [240.42,−.617,−2.4367,.844] |
| Franciscan friary | [227.93,5.439,−2.2106,.561] | [222.691,2.911,−1.648,.113] or .278 for the fanlight |
| Melita Street return | [242.381,−.441,−1.9428,.068] | [244.628,−24.214,1.8722,.32] |
