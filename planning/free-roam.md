# Exploring beyond the guided walk

The bridge, street grid, piazzas and Upper Barrakka galleries form one continuous playable area. About **34.6 hectares** of pavement are reachable from City Gate in the game, estimated on a half-metre grid. The guide still follows its original 473 m line. It can be left at any point.

## Jumping and speed

Use **Space** or the arrow button to jump. **G** toggles guided walking. Press **8** for eight times the walking speed and **1** for normal pace. The walking pace also applies during a guided walk and on routes selected from the map. The camera can rise about 64 cm above its normal height on level open ground. The physics checks overhead clearance and the tops of low posts. It keeps walls, façades and the existing district limits solid.

## The palace district

Walk straight along Republic Street past St Lucia Street, enter Republic Square and follow the edge of the cafés to the National Library. Walk the arcade or pass under the arch on Old Theatre Street. St George’s Square connects to Archbishop Street at the far end of the palace. Turn towards Merchants Street and return by the market or the covered section of Treasury Street. The optional [palace circuit](palace-circuit.md) starts and ends at the café square. It measures about 708 m in the game.

## Downhill from St George’s Square

Continue across Archbishop Street for [two more blocks of Republic Street](lower-republic.md). The two cross streets, St Christopher and St Dominic, both link to Strait Street. You can walk around either block, cross back towards the palace, or stop on the pavement and compare each view with its dated photographs. **Lower Republic** starts the optional 218 m descent. Choose **Fort St Elmo walk** to continue past the [photographed streets and galleries](peninsula.md) to the fort gate.

## Three other walks to try

- **The arcade and Strait Street.** Pass behind the arcade pillars opposite Parliament. At the end of the colonnade turn left along Ordnance Street, then right into Strait Street. Follow it to St Lucia Street and return along Republic.
- **The cathedral side of the grid.** Stay on Republic past the South Street turn. Walk into Great Siege Square, then turn along St Lucia to Merchants Street. Follow Merchants back towards Castille or use St John Street to make a shorter loop.
- **Between Parliament and the theatre.** Pass through the gap between Parliament’s wings, turn towards the theatre and use Ordnance Street to reach Victory Street. Continue past the churches to South Street and Castille Square.

## How the boundaries work

[The district outline and solid footprints](../walk/src/roaming.js) describe the usable space in local metres. The perimeter uses [Valletta’s municipal boundary](https://www.openstreetmap.org/relation/7510580), trimmed at City Gate. The shop wall of the City Gate arcade sits behind the pillars, leaving the covered walkway open. Buildings, bastions, the excavated ditches, two water basins and low parts of the Parliament overhang are excluded. A separate deck carries the player across the fort ditch. Victoria Gate’s four passages connect the upper streets to the harbour road.

A player position must pass both the area check and a 34 cm radius collision check against walls, furniture, columns and rails. [Movement](../walk/src/route.js) splits long commands into steps of at most 12 cm and slides along obstructions. Named street lines supply labels only. The [return path](../walk/src/navigation.js) tests real obstacles when joining the guide again.

## Geography and limits

The [building footprints](../walk/src/blocks.json), street names and simplified centre lines use the 16 December 2026 [Geofabrik Malta extract](https://download.geofabrik.de/europe/malta.html). Geographic data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The small infill blocks use simplified land-use outlines where individual buildings were missing. Sources include ways 730430038, 730430039, 730429466, 730429472, 730429473, 342702010, 342702020, 404358696 and 404358697. Two short returns and the distant silhouettes are inferred. The shop types, window spacing and heights on these fronts are artistic choices.

The model includes streets across the peninsula. Some locations within the boundary still have only approximate geometry. It uses a smooth walking surface across some real stair streets, including parts of Strait Street and Carts Street. The stairs flanking City Gate, private interiors and the lower battery level remain outside the walkable area. The simulation cannot establish real-world access or step-free routes. See the [local council’s accessibility map](https://beltvallettalc.gov.mt/wp-content/uploads/2024/01/VallettaAccessibilityMap.pdf) for a separate street reference.

## Repeat the checks

Run `npm test` in [walk](../walk). The [roaming checks](../walk/tests/roaming.test.js) flood the playable district from City Gate, sample each of the 287 named street sections, walk eight loops in both directions, reject obstructed or out-of-bounds positions, compare indexed and exhaustive collision checks, and probe the actual rendered floor and standing clearance on a one-metre grid. These are discrete checks of the game geometry. They do not certify every point or document a field survey.
