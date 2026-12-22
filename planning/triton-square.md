# Triton Square, Vjal Nelson and the counterguard passages

Turn west at City Gate. The original guide still goes east through Parliament to the Upper Barrakka Gardens. The new paving is accessible during free walking, with the usual jump, 8× speed, photographs and map controls. The [main guide](../walk/README.md) lists the four new walks and all the earlier routes.

## Where the playable area ends

The bridge used to stop at a chain 5.5 metres beyond the starting point. Its two parapets now meet the edge of the ditch. The [walkable outline](../walk/src/forecourtPlan.js) connects the deck to the square and both pedestrian passages. It lies within [Valletta’s administrative boundary](https://www.openstreetmap.org/relation/7510580). The player cannot cross into the Biskuttin, drive a bus or enter private buildings. The hotel corner, treetops and distant skyline seen over the square are background scenery. The [Grand Harbour Regeneration Corporation](https://ghrc.gov.mt/projects/triton-square) describes the regeneration of the square.

The original survey remains in peninsula.json. The footprint of [the basin](https://www.openstreetmap.org/way/561356942) locates its centre at about (−62.41, 2.37) in game metres. The drum and water surface sit inside a 33 m outer ring. The [restoration account](https://timesofmalta.com/article/project-to-restore-triton-fountain-hits-a-big-snag.607949) records 32 original nozzles. The tiers of water follow gravity, with a separate ripple surface and directional spray sound. The cast figures, stone sections and dish were modelled from several angles. The chest material uses the texture of the photographed bronze, and the lower relief repeats a pair of carvings. The figures and flow rates remain estimates.

## The street-level evidence

The files below retain their original photographs. Open a place name for an uncropped comparison. Every asset and credit is recorded with its hash in [the photo inventory](street-photo-sources.json). The photographs are under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Perspective projections, shader colour adjustments and texture crops are in the game.

| Photograph | Photographer and date | What it establishes |
| --- | --- | --- |
| [Tritons' Fountain, Valletta 01.jpg](https://commons.wikimedia.org/wiki/File:Tritons'_Fountain%2C_Valletta_01.jpg) | Simon Burchell, 24 March 2025 | The long approach, tree cover and the mass of the hotel to the right of the fountain |
| [2025 Valletta Triton Fountain 06.jpg](https://commons.wikimedia.org/wiki/File:2025_Valletta_Triton_Fountain_06.jpg) | Zala, 29 June 2025 | The three cascading levels and the trees and palms on the horizon, from the bastion |
| [2025 Valletta Triton Fountain 03.jpg](https://commons.wikimedia.org/wiki/File:2025_Valletta_Triton_Fountain_03.jpg) | Zala, 29 June 2025 | Bronze hands under the saucer, the raised arm, twisting trunks and two rings of water |
| [Tritons' Fountain, Valletta 02.jpg](https://commons.wikimedia.org/wiki/File:Tritons'_Fountain%2C_Valletta_02.jpg) | Simon Burchell, 24 March 2025 | Flutes and scallops in the travertine drum with the water turned off |
| [Valletta bus terminal and 60 year of Malta’s independence.jpeg](https://commons.wikimedia.org/wiki/File:Valletta_bus_terminal_and_60_year_of_Malta%E2%80%99s_independence.jpeg) | Zblace, 20 September 2024 | Paired ticket machines, the gridded ticket window and platform signs in September 2024 |
| [St James Counterguard 31.jpg](https://commons.wikimedia.org/wiki/File:St_James_Counterguard_31.jpg) | Continentaleurope, 14 September 2017 | Lamplit passage leading through the counterguard to the lower court |
| [2025 Valletta St James Bastion 02.jpg](https://commons.wikimedia.org/wiki/File:2025_Valletta_St_James_Bastion_02.jpg) | Zala, 29 June 2025 | Arched bridge and the yellow limestone rising behind the square |
| [2025 Valletta Triton Fountain 04.jpg](https://commons.wikimedia.org/wiki/File:2025_Valletta_Triton_Fountain_04.jpg) | Zala, 29 June 2025 | Blue information sign, dark glazing and folded canopy along the treed edge of Triton Square |

## From the trees to the boarding kerb

The three small booths, the convenience kiosk and the seven platform counters use the OSM building outlines. The silver edges, wood-faced vertical boards and hinged shutters were checked against the [maker’s installation photographs](https://urbadis.com/en/project-item/triton-square-la-valeta-XNUMX/). The ticket booth, slot positions, screens and route boards follow Zblace’s September 2024 view. The metal shelters follow ways 1334998900–1334998906. The station signs follow the mapped A1–A15 stopping positions. For current services consult the [terminal plan](https://www.publictransport.com.mt/busterminalaroundmalta/valletta-bus-terminal/).

The bus bodies and liveries follow the station photograph and the October 2024 views of [BUS 111](https://commons.wikimedia.org/wiki/File:Malta_Public_Transport_BUS_111.jpg) and [electric BUS 216](https://commons.wikimedia.org/wiki/File:Malta_Public_Transport_BUS_216,_King_Long_XMQ6127CGWE.jpg). They are stationary scenery. Their positions and destination boards are illustrative. The remaining booth interiors, merchandise, taxi kiosk proportions, street trees and individual fixtures are approximations. The terminal grade uses the 2018 Malta Planning Authority terrain returns of about 43 m at the first shelters and 40 m near the far end.

## Below the counterguard

Ways [878986415](https://www.openstreetmap.org/way/878986415), [878986416](https://www.openstreetmap.org/way/878986416) and [878986417](https://www.openstreetmap.org/way/878986417) distinguish the covered descent, daylight section and second tunnel. The route drops 3.15 m inside the first passage. Recessed lighting, the post and the arch sections follow the 2017 view. See [the Central Bank study](central-bank.md) for the screen, the rotunda, the former gallery and the upper entrance. The [land-front study](land-front.md) describes the opposite view towards Salinos. [Battery Street](barrakka-west.md) gives the older photographs used around the garden and Lloyd House. No matching contemporary photograph was available for every side or every counter.

## Coverage check

On a half-metre grid starting at the City Gate spawn, 67,250 reachable samples now lie outside the previous walking outline. That is about 16,813 m² of newly accessible paving. Of this area, about 1,137 m² lies on the upper approach by the bank. The test uses the full player radius, the physical walls and the actual building footprints. It excludes the fountain basin, bus lanes, background scenery and isolated courts. No connected sample crosses the municipal boundary.

The new area has 21 paired viewpoints including Salinos. The longer Salinos camera ray crosses the ditch to the centre circle. The [movement tests](../walk/tests/roaming.test.js) check the basin and both tunnels, the [route tests](../walk/tests/route.test.js) check camera targets and door openings, and the [guide tests](../walk/tests/navigation.test.js) cover all four walks in both directions.
