# Valletta on foot

[Interactive plan and map](https://chatgpt.com/space/page_2f9f30a74b088191b4ff38b6fd4865c1) · [Pilot route](pilot-walk.geojson) · [Map coverage](pilot_counts.json) · [Bridge samples](walk_check.json) · [Repeat the checks](#repeat-the-checks)

The [West Street church and houses](pilar.md), [Boat Street](capo.md) and [Pinto Stores](pinto.md) each have a short guided walk. On Merchants Street, the [church at number 83](merchants-end.md) faces the block containing [C. Camilleri Dolceria](dolceria.md). The source notes identify details supported by photographs and those estimated from the survey.

The [City Gate approach](triton-square.md) opens onto Triton Square and Vjal Nelson. Walk through the two passages to the [Central Bank courtyard](central-bank.md). Compare the [St John Counterguard](land-front.md) and [Battery Street near the garden](barrakka-west.md) with their dated studies.

At the market, follow [St Paul Street and the Old Theatre steps](lvant.md) past [Le Parisot](parisot.md). Further east, [Mediterranean Street](mediterran.md) connects to [Wells Street](ibjar.md) and the [shore descent beside the infirmary](infirmary-coast.md). Each study distinguishes photographed details from estimated elevations.

The [current game](../walk/README.md) extends along Republic Street from St George’s Square to Fort St Elmo. From the ridge, the [Marsamxett walks](marsamxett-bend.md) reach the double arch on St Michael Street and both levels of the English Curtain. The [Merchants Street walk](merchants.md) crosses the city from Castille to Sacra Infermeria. The [peninsula notes](peninsula.md) distinguish photographed buildings from estimated blocks and document the street network, terrain and city boundary.

Design snapshot of 17 December 2026. The pilot geometry and tests are planning evidence. The [first playable walk](../walk/README.md) includes [free exploration](free-roam.md), a [second walk around the palace](palace-circuit.md) and an optional guide to the harbour railing.

**Build one walk at full release quality from City Gate to Upper Barrakka Gardens, then expand across Valletta street by street.** The test is simple. Can someone who knows the city find the harbour with the map closed? Someone who has never visited should remember how to get back.

Start with a browser game that opens directly into guest play. Use real street geometry, a hand-built walking surface and original architecture at eye level. Give Google Maps a useful role in a visitor journal. The playable city, including photos taken in the game, should work with Google services switched off.

The [street photography study](landmark-photos.md) records the first photographic reconstruction, with separate notes for the bridge, façades and gardens.

## The first walk

Cross the bridge with Triton Fountain behind you. The walls crowd the view, then open onto Republic Street. Pass Parliament and the former opera house, turn right up South Street (Triq in-Nofsinhar), cross Castille Square and enter the gardens. Save the widest view of Grand Harbour and the Three Cities for the last few steps. [Malta’s National Statistics Office describes the route](https://nso.gov.mt/how-to-find-us/), and [Ambjent Malta describes the garden and its views](https://ambjentmalta.gov.mt/what-we-do/managed-sites/upper-barrakka/).

**The proposed route measures about 470 m.** That is roughly 5½ minutes of uninterrupted walking at 1.4 m/s. Design for 10–15 minutes with discoveries. The optional branch via St Ursula Street and Battery Street adds about 120 m each way toward Lascaris. The proposed crossings in Castille Square need an on-site check. Inspect [the route in GIS](pilot-walk.geojson) or switch layers in the [interactive map](https://chatgpt.com/space/page_2f9f30a74b088191b4ff38b6fd4865c1).

### Three Frames Before Noon

Offer a small envelope of three illustrated clues at the bridge. Players can ignore it, find the views in any order, or ask for a hint. Each photograph becomes a postcard in a personal album. Give a small framing cue when the subject comes into view and let the player choose the exact composition.

1. **Depth.** Photograph the ditch and a wall from the bridge. Let the sound of footsteps change as the player crosses the gap. The [architects’ account](https://www.rpbw.com/project/la-vallete-city-gate) describes the opening and the 8 m breach in the fortifications. Use that width to check the model’s scale.
2. **A view through stone.** From Republic Street, frame St James’s Cavalier between Parliament’s two blocks. The architects deliberately preserved this sightline. The player discovers it by stepping sideways. This is also a stringent test of the building model and camera.
3. **The harbour.** Find a garden arch that frames the water and the opposite shore. As the simulated noon salute approaches, a few visitors turn toward the battery. Let the player wait, skip to the moment or replay it. The [battery operator](https://www.salutingbattery.com/) lists a noon display. Keep the scene on the public garden level and offer a caption and reduced-volume option.

Check the camera’s direction, the visible fraction of the subject and an unobstructed sightline. Accept several viewpoints. A pin behind a wall never completes a photograph. Give feedback such as “Try a little farther left” and provide an assisted framing button. Save progress locally and allow a retake. Completing the set unlocks an illustrated clue for a side street, while every open street remains freely accessible.

### What makes the city feel inhabited

Use a close third-person camera with an optional first-person view, keyboard and mouse, gamepad and touch. Shorten the camera arm near walls, keep the horizon steady on stairs and let players turn off bob, automatic camera motion and the minimap. Search accepts Maltese and English names with or without accents. Offer directions along open paths or a jump to a verified public landing.

Start with one carefully lit late morning. Use the warm reflected light beneath limestone overhangs, muted street noise under the gate, distinct footsteps on the bridge and paving, and harbour sound that opens out at the terrace. Record locally with permission. Give small groups simple destinations, breaks and reactions to the salute. Keep the path clear when someone stops to take a picture.

Later, use different times of day to change who is out, which doors open and which stories become available. A fictional print shop can commission a second postcard set along Strait Street. A delivery to the wharf can teach the difference between a steep descent and taking the lift. Have a Maltese editor review dialogue, names, pronunciation and historical claims.

## What the two references teach

**[Miami OH Simulator](https://miamiohsimulator.com/)** moves from a scenic introduction into guest play. Walking from the Hub into the Academic Quad brought up a brief local story and a nearby guide interaction. Its About screen credits OpenStreetMap, USGS elevation and Three.js. Keep that immediate sense of arrival. Give the player control at the bridge before presenting social options.

**[Hoosier Simulator](https://github.com/SyntaxError403/hoosier-simulator)** combines search, walking directions, jumping to places, local activities and optional multiplayer. Its [street preparation script](https://github.com/SyntaxError403/hoosier-simulator/blob/main/scripts/streets.py) processes local OpenStreetMap extracts. The project prioritises authored landmarks over inferred façades and [compares repeatable camera views](https://github.com/SyntaxError403/hoosier-simulator/blob/main/CONTRIBUTING.md). Apply those production practices. Upgrade the straight-line compass to account for Valletta’s walls and different street levels. Build original code, activities and art.

## What the real data can support

**The bridge is the first test.** In samples taken every 5 m from the start, the terrain grid falls from a raw value of 48 to 32 and returns to 48. The surface grid stays at 48 across that span. This fits the ditch below a continuous deck. A player placed directly on terrain would descend into the ditch. A player placed on the highest surface could later walk on trees or roofs. Model the bridge deck, ditch and parapets separately.

**Street and building coverage.** A 16 December 2026 [Geofabrik extract of Malta](https://download.geofabrik.de/europe/malta.html) yielded 219 closed building outlines in the pilot sample. Only 26 give a floor count, and just one of those gives a height. That leaves **193 with neither**. Of 30 stair segments, 18 give a step count and none gives width or numeric slope. The stair branch requires measurements even where a line already exists.

These counts describe [OpenStreetMap objects](https://www.openstreetmap.org/copyright) in a rectangle from 14.507° to 14.514° E and 35.894° to 35.899° N. Each way with at least one vertex inside counts once. Eight building relations were tracked separately. A mapped outline may represent part of a structure or a whole block. The figures should not be extrapolated to all of Valletta.

**Elevation.** The Planning Authority’s [terrain and surface catalogue](https://portal.data.gov.mt/data-service/inspire-directive-annex-ii?license_id=CC-BY-4.0&organization=planning-authority&res_format=wcs) describes 1 m products derived from the same 2018 LiDAR survey. The pilot used a 460 × 340 m sample from each service. The [terrain service](https://malta.coverage.wetransform.eu/dtm_1m_2018/ows?SERVICE=WCS&VERSION=2.0.1&REQUEST=DescribeCoverage&COVERAGEID=dtm_1m_2018) and [surface service](https://malta.coverage.wetransform.eu/dsm_1m_2018/ows?SERVICE=WCS&VERSION=2.0.1&REQUEST=DescribeCoverage&COVERAGEID=dsm_1m_2018) returned 8-bit grids with roughly 0.15 m pixel spacing and slightly different origins. Pixel spacing does not establish accuracy. Confirm vertical units, datum and processing history against surveyed controls before interpreting values as heights. Request higher-precision source data if needed.

**Footprints and imagery.** The [government building catalogue](https://portal.data.gov.mt/dataset/large-scale-topography-buildings/resource/b36c185f-fa58-4134-9bfc-ccda7bd8e629) displays CC BY 4.0. The linked [feature service](https://haleconnect.com/ows/services/org.1261.af1f626c-3200-4fb6-8ae0-a3426b6b4a6e_wfs?Request=GetCapabilities&SERVICE=WFS) and [dataset record](https://haleconnect.com/services/bsp/org.1261.af1f626c-3200-4fb6-8ae0-a3426b6b4a6e/md/dataset/dataset1) also direct users to the Planning Authority for cost and licence conditions. Obtain written clarification for adaptation, distribution and commercial use before shipping those footprints. Start with OpenStreetMap outlines and original measurements. Use the [2018 orthophoto](https://portal.data.gov.mt/en_GB/dataset/orthoimagery-2018/resource/185763cf-c6f5-4ffb-862d-df5c472a7f32) for dated context after checking the licence on the delivered product. Recheck changes in person.

**Rights and credits.** Record provider, date, geographic extent, source hash, licence, transformations and required credit for each input. Keep original art, survey data and OpenStreetMap-derived databases separately traceable. Credit [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) in the map and credits. Review [game attribution](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines#Computer_games_and_simulations) and [ODbL release duties](https://osmfoundation.org/wiki/Licence/Community_Guidelines/Produced_Work_-_Guideline), including making any qualifying derivative database or required changes available. Clear capture rights, remove faces and number plates from textures and leave private interiors out.

## Where Google Maps belongs

**Use Google for a live “Visit in real life” card.** Bind a reviewed Place ID to a landmark. On request, let [Places UI Kit](https://developers.google.com/maps/documentation/javascript/adopt-places-ui-kit) show available visitor details with Google’s credits. Keep this separate from authored game text, saved postcards and offline assets. Restrict the browser key by API and domain, set quotas and billing alerts, and hide the card gracefully on failure. Google’s [service-specific terms, §16.1](https://cloud.google.com/maps-platform/terms/maps-service-terms) and [EEA guidance](https://developers.google.com/maps/comms/eea/places) expressly accommodate the kit alongside other maps.

**Keep Google imagery out of the asset pipeline.** Under [standard platform terms, §3.2.3](https://cloud.google.com/maps-platform/terms) and [Map Tiles policies](https://developers.google.com/maps/documentation/tile/policies), do not scrape or store Street View, trace footprints, turn elevation samples into terrain, or derive meshes, textures, collision or navigation from Google tiles. A different written licence would warrant a new review.

**Optional aerial experiment.** Google’s [coverage table](https://developers.google.com/maps/coverage) lists Malta. Test an isolated, live [3D overview](https://developers.google.com/maps/documentation/tile/3d-tiles) only if it helps players orient themselves. Inspect the actual peninsula, credits, terms, device cost and performance before including it. For a new project linked to an EEA billing address, [raw Photorealistic 3D Tiles are unavailable](https://developers.google.com/maps/comms/eea/map-tiles). Evaluate Google’s hosted 3D Maps view separately or omit it. The billing account and contract determine eligibility.

## From survey to playable streets

1. **Capture a reference walk.** Pair a local guide with an environment artist and surveyor. Walk the main line and the stairs both ways. Record public access, gate states, riser and tread dimensions, curb heights, widths, landings, wall tops, entrances and sightlines. Take calibrated overlapping photos and separate sound recordings. Reserve independent measurements and eye-level photos for testing.
2. **Build a repeatable map import.** Use Python, GDAL, pyproj and Shapely with a versioned GeoPackage. Preserve the source coordinate systems, transform to WGS 84 / UTM 33N (EPSG:32633), then subtract a fixed origin for engine coordinates. Keep explicit levels for bridges, roofs, stairs and tunnels. Align the two rasters before comparing them. Validate shifts and vertical offsets on held-out survey points.
3. **Generate a rough city.** Repair invalid building rings, retain courtyard holes and separate joined frontages. Estimate roof planes from robust interior surface samples after excluding trees and equipment. Sample each entrance at its own street level and keep a continuous cornice where it spans a slope. Mark measured, inferred and unknown features so artists can see where work remains. Store corrections by stable feature ID and flag conflicts on every rebuild.
4. **Author what the player touches.** Hand-build the gate, Parliament, theatre ruins, Castille, garden arcades and the skyline across the water. Make a reusable library of limestone courses, enclosed timber balconies, shutters, doors, shop signs, drainpipes and paving. Match each principal frontage to field photos. Use scans as modelling references and rebuild clean geometry, materials and collision.
5. **Separate appearance from movement.** Export render meshes, collision surfaces, a pedestrian route graph, crowd navigation and interaction anchors independently. Put each stair flight on surveyed landings, render the actual treads and test a smooth collision ramp with animated foot placement. Link stacked paths only at valid stairs, doors or lifts. Flag unverified accessible routes instead of guessing.
6. **Stream and test.** Split the world into roughly 64 m cells as a starting point. Keep a low-detail skyline resident and preload nearby cells along likely paths. Load collision before entry, retain it through visual detail changes and restore the last safe landing after a failed load. Compare saved views and rerun the full walk on every release.

### Engine and delivery

Start with TypeScript, Vite, Three.js and a fixed-step [Rapier character controller](https://rapier.rs/docs/user_guides/javascript/character_controller/). Build assets in Blender and export [glTF with compressed textures and meshes](https://threejs.org/docs/pages/GLTFLoader.html). Test [WebGPU and WebGL 2](https://threejs.org/docs/pages/WebGPURenderer.html) on real devices. Serve versioned content from a CDN, keep saves in IndexedDB and allow solo play without a game server.

Browser delivery is an assumption drawn from both references. Before mass-producing streets, compare the same gate, stair flight and harbour view on the intended hardware. If the web version loses the masonry detail, lighting or movement quality the project depends on, benchmark those same assets in a native Unreal build. Choose native if that gain warrants an install. Keep the source survey and master art portable.

## Production milestones

**1 · Prove the bridge and one flight of stairs.** The GIS engineer and gameplay developer build a plain, untextured walk with visible collision and routes. Pass when the player crosses the gate at deck level, the ditch stays independent, stairs work in both directions and a blocked stair prompts a valid reroute or an honest unavailable message.

**2 · Finish the first walk.** The art, audio and design team completes both paths at release quality, including the three photographs, a free-roam option, local saves and the simulated salute. Review in person with residents and with players who have never visited Malta. Repeat until the tests below pass.

**3 · Prove a second neighbourhood.** Extend Republic Street to St John’s Co-Cathedral and St George’s Square. Connect Merchants Street and a loop through Strait Street. Introduce denser shopfronts, an original indoor space with permission and a second local story. Measure artist time per finished frontage, terrain corrections per block and device memory before projecting citywide cost.

**4 · Connect the peninsula.** Add the routes toward Fort St Elmo, Lower Barrakka, the Marsamxett side and the [Barrakka Lift to Lascaris Wharf](https://www.transport.gov.mt/maritime/ports-commercial/barrakka-lift-826). Track every public street, stair and square as playable, verified closed, or unresolved. Keep distant harbour scenery outside the playable boundary until it receives the same treatment. Resolve every unexplained break before calling the city complete.

**5 · Add shared visits.** Once solo exploration stands on its own, test invitation-only walks with a shared time of day, meet-up points and paired photo clues. Keep solo saves independent. Add public chat only with a moderation, reporting and privacy plan.

### Proposed release tests

- **Recognition.** At least 8 of 10 local testers identify at least four of five unlabelled street views. Include two ordinary corners. Review every mistaken turn with a local editor.
- **Exploration.** At least 8 of 10 first-time players reach the overlook without staff help. At least 7 can retrace the route or explain the key turn afterward. Record where clues or navigation failed.
- **Geometry.** Withhold at least 20 survey points from construction. Target a median horizontal error under 0.5 m at ordinary façade corners and no more than 5 cm of vertical mismatch where walkable surfaces meet. Check every principal view against the reserved photos.
- **Movement.** Run 100 automated return trips including the stairs, with no falls through surfaces, stuck states or wrong-level shortcuts. Manually test railings, crowded landings, camera clipping, reduced motion and touch controls.
- **Performance.** Start with a 95th-percentile frame budget of 16.7 ms at 1080p on an RTX 3060-class PC and 33.3 ms at adaptive resolution on iPhone 13 Safari and Pixel 7 Chrome. Repeat for 20 minutes from cold and warm starts. Test dropped networks, tab resume, graphics resets and save migration. Reduce distant detail before compromising the walking surface.
- **Release integrity.** Verify source permissions and attribution, check all place names, confirm the main route works with external providers blocked, and test that a map update preserves handcrafted changes.

**First deliverable for development.** A replayable bridge crossing and stair descent, a recorded comparison against field references and a short list of unresolved measurements. Fund local survey and environment art first. Set the full-city budget and schedule from the first two finished neighbourhoods.

## Repeat the checks

Use the project root as the working directory. The scripts read local inputs without changing them. Python 3.13, osmium 4.4.0, Pillow 11.0.0 and pyproj 3.8.0 were used for this snapshot. Create a temporary environment and download the inputs outside the repository.

```bash
study_dir="$(mktemp -d)"
python3 -m venv "$study_dir/tools"
"$study_dir/tools/bin/python" -m pip install osmium==4.4.0 Pillow==11.0.0 pyproj==3.8.0
curl -fLsS -o "$study_dir/malta.osm.pbf" 'https://download.geofabrik.de/europe/malta-latest.osm.pbf'
curl -fLsS -o "$study_dir/gate-dtm.tif" 'https://malta.coverage.wetransform.eu/dtm_1m_2018/ows?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=dtm_1m_2018&SUBSET=E(455600,456060)&SUBSET=N(3972330,3972670)&FORMAT=image%2Ftiff'
curl -fLsS -o "$study_dir/gate-dsm.tif" 'https://malta.coverage.wetransform.eu/dsm_1m_2018/ows?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=dsm_1m_2018&SUBSET=E(455600,456060)&SUBSET=N(3972330,3972670)&FORMAT=image%2Ftiff'
"$study_dir/tools/bin/python" planning/audit_pilot.py "$study_dir/malta.osm.pbf" > "$study_dir/counts.json"
"$study_dir/tools/bin/python" planning/check_walk.py "$study_dir/gate-dtm.tif" "$study_dir/gate-dsm.tif" > "$study_dir/walk.json"
diff -u planning/pilot_counts.json "$study_dir/counts.json"
diff -u planning/walk_check.json "$study_dir/walk.json"
```

- **Map audit.** [audit_pilot.py](audit_pilot.py) checks tag presence. The live Geofabrik file changes. Compare its replication timestamp and SHA-256 with [pilot_counts.json](pilot_counts.json) before interpreting a difference. The snapshot used sequence 5000, 16 December 2026 at 21:21:18 UTC. Relations and tagged ways can overlap. Even a positive tag needs verification.
- **Proposed walk.** [pilot-walk.geojson](pilot-walk.geojson) is a WGS 84 FeatureCollection with ordered LineStrings. Import the first five as the main line and the last two as the out-and-back branch, shown in one direction only. Each feature lists source way IDs. The two `suggested crossing` lines are editorial connections across pedestrian areas, subject to field inspection. Street centre lines are production guides. Finalise actual pedestrian surfaces and crossings separately. Projecting the connected paths to EPSG:32633 gives 466.2 m and 120.9 m respectively before slopes. Adding the return detour makes about 708 m.
- **Bridge test.** [check_walk.py](check_walk.py) checks all segment lengths, endpoint continuity and the branch junction. It samples each GeoTIFF independently along the main line from 0 to 50 m in 5 m increments, ignoring no-data pixels. [walk_check.json](walk_check.json) records the hashes, grid transforms and raw medians. The terrain and surface sample origins differ by about 0.10 m east–west. Match by projected position. Never subtract arrays by index or equate these bytes to surveyed metres.
- **Data rights.** Route geometry and OSM counts use [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via [Geofabrik](https://download.geofabrik.de/europe/malta.html). The route is adapted with selected segments and two proposed crossings and is offered under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The Malta Planning Authority [Digital Terrain Model 2018](https://portal.data.gov.mt/dataset/digital-terrain-model-2018/resource/ae75c703-caff-4d98-bb7e-e71e598ac706) and [Digital Surface Model 2018](https://portal.data.gov.mt/dataset/digital-surface-model-2018/resource/8ce8c70d-a54d-49e7-9e19-86dc5aae4fcd) are listed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). This project cropped them and computed sample medians. No government building geometry or Google content is included.
