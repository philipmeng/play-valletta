# Play Valletta

**[Play at playvalletta.com](https://playvalletta.com/)** · [Take the 30-stop guided walk](https://playvalletta.com/?walk=grand-tour) · [Visit the noon salute](https://playvalletta.com/?view=salute) · [Send feedback](https://playvalletta.com/feedback)

Explore Valletta, Malta, in a first-person 3D walking game built with Three.js. Walk freely from City Gate, take the 2.82 km guided tour through the cathedral district, St George’s Square and Fort St Elmo, or take the 473 m short walk to Upper Barrakka for the noon gun. Open a place name to compare its model with dated street photographs.

Use **WASD** or the arrow keys to move, drag to look around, **Space** to jump and **G** to toggle the guide. The speed button goes up to 8×. The game also has touch controls. A WebGL 2 browser with hardware acceleration is required.

Created by **Philip Meng**.

## Run locally

Use Node.js 22.19 or newer in the Node 22 line, and npm. This repository includes the source imagery, so the first clone is substantial. The web build sends smaller images to players.

```sh
cd walk
npm ci
npm run build:web
npm run check:web
npm run preview:web
```

The game can run from a static HTTPS host without a map API key. To test feedback locally after building the web edition, run `node scripts/build-worker.mjs`, then `node scripts/preview-worker.mjs`. This preview uses an in-memory SQLite database and sends no mail. See [hosting and feedback](planning/hosting.md) for production setup.

Use `npm run dev` to work with the original images, or `npm run portable` to create the full-resolution, self-contained `Play Valletta.html` in the project root. Run `node scripts/check-portable.mjs` to verify its images.

## Explore the project

- [Walks, viewpoints and controls](walk/README.md)
- [Performance and hosting](planning/hosting.md)
- [How the city is reconstructed](planning/peninsula.md)
- [Street photography and attributions](walk/public/sources.txt)
- [Third-party software and font notices](walk/public/licenses.txt)

From `walk/`, run `node --test --test-concurrency=2 tests/*.test.js` for the geometry and gameplay tests. The full-city checks build a substantial 3D scene in memory.

## Credits and rights

Geography © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), adapted under ODbL 1.0. Elevation data adapted from the Planning Authority of Malta, CC BY 4.0. Street photographs, textures, fonts, software and derived data retain their individual terms as listed in the credits. Web images are resized, encoded as WebP and, where the model uses only part of a photo, cropped. No additional licence for the original game code is granted here.

This is an evolving artistic reconstruction. Shops and historical details reflect different dates. It is unsuitable for real-world navigation.
