# Regency House and the St Lucia Street corner

## Scope and location

The initial survey called this strip Savoy. The three OSM buildings are actually east of the law courts, from the northeast corner of Republic and St Lucia Streets to the row adjoining Republic Square. The Savoy opposite St John's Square lies farther west and has its own model in `lawCourts.js`. A [May 2024 view of the street, VAL 1850](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/8d4e00e9-8faa-4306-b21c-6e3210367f37/VAL+1850.jpg) helps distinguish these locations.

| OSM way | Edge | Local x or z, metres | Model |
| --- | --- | --- | --- |
| 391539984 | 0 | z −20.11 to −3.85 | St Lucia return, two plainer entrances, Monsoon Children and Accessorize window |
| 391539984 | 1 | x 429.83 to 441.30 | Accessorize, O La LAAA, E.B. Dowling |
| 391539986 | 1 | x 441.30 to 456.41 | Bubbles stair, Bananas, Charles Bar, Regency House entrance, The Gram |
| 391539978 | 5 | x 456.41 to 470.60 | Bubbles Accessories and adjacent shoe window, Cost. Borg, second Regency House entrance, cream blind |

## Visual evidence

The shop signs represent a documented historical sequence. The strongest continuous external survey is June 2017. The complete frontage could not be reconfirmed for 2024–26.

- [Buildings of Malta, Republic Street](https://www.buildingsofmalta.com/valletta-triq-irrepubblika), especially [VAL 660](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/1615911632189-QLKT9BMSH7ADBZZ5V4R8/1+VAL+660+%28ss%29.jpg) and [VAL 661](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/1615911515266-WCXOTVBL6FNZPPJCU2MT/1+VAL+661+%28ss%29.jpg), June 2017. The former follows the projecting St Lucia balcony around onto Republic. The latter identifies both Regency House entrances, the four-leaf ochre doors over Bananas, straight first-floor rails, green canopy over three doors, floodlights, separate second-floor ironwork towards the east, hood mouldings and interruptions in the attic string course. The survey labels Regency House as 257, so the model avoids assigning a suite number to the portals.
- [VAL 337 and 338, November 2016](https://images.squarespace-cdn.com/content/v1/5e4410d70a0716353828454e/5206a95e-0c68-40cd-88c3-ca6560e2d477/2+VAL+337%2B338+%28ss%29.jpg) show the raised mannequin window on the left of the rising stair. The blue lettering radiates from the O on the projecting glass case. These catalogue images informed the geometry only.
- [Republic Street and Republic Square](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Republic_Street_%26_Republic_Square.jpg), Txllxt TxllxT, 6 October 2017, confirms the other end of the row on the right. The [two Cost. Borg shops](https://www.yabstamalta.com/listing/view/141542/cost-borg) are easy to confuse. Here the menswear shop is at 250 under the stone arch with the reddish-brown blind.
- [Bubbles Accessories](https://www.yellow.com.mt/bubbles-accessories_handbags-accessories%2Bvalletta/) and [E.B. Dowling](https://www.yellow.com.mt/dowling-e-b_jewellers%2Bvalletta/) are directory cross-checks only. The 2013 photograph below actually prints 252 on the fascia and 257 on the sign directing visitors to the upstairs shop. [A later OSM point for The Gold Market](https://www.openstreetmap.org/node/13207157160) does not securely resolve the current arrangement, so its name has not been added. The [closure of L-Amerikan](https://timesofmalta.com/article/iconic-valletta-shop-amerikan-closes-four-generations.1015020) makes its former sign inappropriate at the final shop. The cream blind remains there without a tenant label.

## Photographs reused in 3D

- [Malta - Valletta - Republic Street - View into St. Lucia's Street.jpg](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Republic_Street_-_View_into_St._Lucia%27s_Street.jpg), Txllxt TxllxT, 6 October 2017, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). `svy-lucia.jpg` is a reduced, uncropped copy. The gold lettering, horizontal transom and scroll relief are individually reprojected on the shop and corner pilaster.
- [Malta - Valletta - Triq ir-Repubblika 16 ies.jpg](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_ir-Repubblika_16_ies.jpg), Frank Vincentz, 8 March 2013, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). `svy-bubbles.jpg` is the 1920 px Commons rendition. The two shop signs, bag shelves, fabric racks, orange stair directions and shoe case occupy separate surfaces. Only the mirrored brand lettering is repeated at the far stair. Reprojected photographic details retain the respective source licences.

## Approximation and checks

The street frontage is about 40.78 m, with a 16.27 m return. The 2018 surface model and the undivided photographed cornice support a shared roof near y +14.4 m over pavement at −1.6 m. The higher eastern volume reaches about +17.42 m behind the cornice. Positions of the openings, depths, stair risers, material shades, rear volume and the two less-visible St Lucia entrances are estimates. The displays use stylised objects and small existing shop samples for atmosphere. They do not reproduce present merchandise or establish an interior plan. The exterior is the walking boundary.

The three exports are `savoyShops(w,f,id,e,top)`, `savoyCuts(id,e)` and `savoyRoof(id)`. Isolated construction with the project frames and polygon shells gave 17 recesses, 34 successful sightline probes at 1.823 m over the pavement, and no obstructions in the sampled main walking lane from x426 to 471, z−1.06 to 2.30. The shallowest opaque hit was 1.089 m from a point 0.4 m out. Another 34 probes at 1.696 m and ±14% of each width passed the depth-scaled threshold used in the full street test. At E.B. Dowling both returned 1.560 m from 0.73 m out. Both photographic materials have nondegenerate UVs within the registered regions.

| View | Overview [x,z,yaw,pitch] | Detail |
| --- | --- | --- |
| St Lucia corner and the long balcony | [425.44,3.02,−.757,.471] | [432.82,.79,−1.54,.369] |
| Monsoon and the Accessorize return | [425.31,−10,.633,.363] | [436,1.22,−1.61,.4] for the adjacent turquoise bay on Republic |
| Regency House stairs | [442.12,3.66,−.594,.392] | [451.51,.18,−1.52,.362] |
| Bubbles at 252, as photographed in 2013 | [461.76,3.73,−1.907,.31] | [458.5,−.66,−1.47,.3] |
| Cost. Borg and the arched fanlight | [461.76,3.73,−1.907,.31] | [464.1,1.03,−1.72,.31] |
