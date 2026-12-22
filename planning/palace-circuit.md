# From Republic Square to the palace and the market

Select **Palace circuit** on the opening screen to start in front of the National Library. The circuit follows about 708 metres of pavement. At normal speed it takes about 7½ minutes. Press **8** to cover it in about 56 seconds. Move with the keys or thumbstick to leave the circuit at any time.

To reach the new streets from City Gate, stay on Republic Street past the turn to South Street. Pass Great Siege Square and St Lucia Street. Caffè Cordina is on the left, with Republic Square and the library on the right. Keep going to St George’s Square, then turn right on Archbishop Street to reach Merchants Street. Follow the back of the palace to the covered market.

| Map | Place | What to look for |
| --- | --- | --- |
| A | Republic Square | Walk around Queen Victoria and beneath the library arcade. Look towards Old Theatre Street for the arch linking the library and palace. |
| B | St George’s Square | Cross the fountain deck. Compare the entrance to the Main Guard with the palace balconies, then visit the Sette Giugno monument by Archbishop Street. |
| C | Valletta Food Market | Approach between the terrace tables. Return along Old Theatre Street, then turn under the library into Treasury Street and continue to St Lucia Street. |

The **Street details** tab has seven new views. Select the place name for the source album or **Closer look** for a second viewing position. **Guided walk** still follows the garden route. It finds a walking path back from the new district. Selecting a street on the map also works across both areas.

## Geography and boundaries

The source is the 16 December 2026 [Malta extract](https://download.geofabrik.de/europe/malta.html), © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The [extractor](build_streets.py) retains all 161 previous rings and adds 13 building and 9 inferred street-wall rings. The map, collision tests and rendered façades use the same [ground-floor outlines](../walk/src/centreMap.js). The centre-facing edges of the palace and Main Guard are straightened between corners for the stonework. The main mapped features are [Republic Square](https://www.openstreetmap.org/way/31232942), [St George’s Square](https://www.openstreetmap.org/relation/8021724), [the palace](https://www.openstreetmap.org/relation/4434917), [the library](https://www.openstreetmap.org/way/339474207), [the market](https://www.openstreetmap.org/way/31232775) and [the fountain](https://www.openstreetmap.org/way/561360523).

The library has separate ground-floor masses on either side of [the Treasury Street tunnel](https://www.openstreetmap.org/way/154334060). Its width, vault, lamps and doorways are estimated. The overhead arch on Old Theatre Street is a separate crossing. Both passages are open. The circuit visits the street façades and the covered walks. The palace courtyards, library rooms and market interior are closed.

The playable area remains inside Valletta. The former limits of this circuit are open to [free exploration across the peninsula](peninsula.md). Street grades ease between the earlier Castille model and the two squares. They do not reproduce every step or slope.

## Street photography

The [National Library](library-photos.md), [Grandmaster’s Palace and Sette Giugno](masters-palace.md), [Main Guard and east end of the square](main-guard.md) have separate reconstruction notes. The remaining sources are listed here. Each linked photograph opens its own Commons description and licence. The game retains unedited copies of the supplied renditions. The meshes project portions of the photographs onto doors, signs, windows and ornament.

| Street feature | Source and use |
| --- | --- |
| Casa del Commun Tesoro | Continentaleurope’s [2015 doorway](https://commons.wikimedia.org/wiki/File:Casino_Maltese_-_Knights_Treasury_-_Valletta_Malta.jpeg) and [2016 corner view](https://commons.wikimedia.org/wiki/File:Casa_del_Commun_Tesoro.jpeg), CC BY-SA 3.0. The rail, corbels and surrounds project in front of photographed surfaces. Caffè Cordina’s sign and two arches follow the older view. The neighbouring display combines the mapped shop with an older window. The pastry case is illustrative. |
| Western terrace | Continentaleurope’s [2017 side view](https://commons.wikimedia.org/wiki/File:Bibliotheca_VLT_01.jpg), CC BY-SA 4.0, shows the arch rhythm, shuttered upper windows and stone balconies. The café furniture and pruned trees also follow the 2023 library photograph. |
| Letter and telephone boxes | [© Marie-Lan Nguyen / Wikimedia Commons / CC-BY-2.5](https://commons.wikimedia.org/wiki/File:Red_telephone_box_and_post_box_Misrah_Ir-Repubblika_Valletta.jpg), 2012. The letter box follows [the mapped location](https://www.openstreetmap.org/node/2083236844). The position and present condition of the adjacent kiosk are unconfirmed. |
| Library link over Old Theatre Street | Frank Vincentz’s [2013 street view](https://commons.wikimedia.org/wiki/File:Malta_-_Valletta_-_Triq_it-Teatru_l-Antik%2BMisrah_ir-Repubblika_01_ies.jpg), CC BY-SA 3.0. The photo establishes the upper window, pediment and arch. |
| Is-Suq tal-Belt | [Continentaleurope, January 2018](https://commons.wikimedia.org/wiki/File:Is-Suq_tal-Belt_11.jpg) and [No Swan So Fine, June 2018](https://commons.wikimedia.org/wiki/File:Is-Suq_tal-Belt%2C_June_2018_%285%29.jpg), CC BY-SA 4.0. Both show eight central arches, narrow end bays and the recessed glass roof. Outdoor seating and blackboard positions vary. |

The dry fountain is based on the mapped deck and observations of [the working jets](https://commons.wikimedia.org/wiki/File:Valletta_Fountain%2C_March_2010_%284448739664%29.jpg). The design uses 26 simulated jets, with animated spray and a thin reflective layer on the paving. The jet count, timing and synthesised sound are artistic estimates. See the [2009 account of the square’s redesign](https://timesofmalta.com/article/water-jets-wi-fi-for-valletta-square.256271). This is a composite of several dates. It cannot confirm the current tenant mix, operating hours or condition of every façade.

## Verification

The [roaming tests](../walk/tests/roaming.test.js) flood the district from City Gate on a 0.5 m grid. Approximately 55,830 m² are connected, compared with about 44,900 m² before this extension. Separate one-metre samples check the rendered pavement and headroom at 55,994 positions. [Navigation tests](../walk/tests/navigation.test.js) traverse the circuit in both directions and reconnect the new viewpoints to the earlier walk. [Scene tests](../walk/tests/route.test.js) cover jumping, fountain motion, pedestrian buffers, saved positions, texture coordinates and source hashes.

The [photographic inventory](street-photo-sources.json) and [in-game credits](../walk/public/sources.txt) include all 17 new images. The browser uses reduced texture copies for distant streets and restores the close-up versions as the player approaches. The photograph viewer always opens the bundled file.

