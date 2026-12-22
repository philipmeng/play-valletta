# Running Play Valletta on the web

The [GitHub repository](https://github.com/philipmeng/play-valletta) holds the editable game, geography, photograph inventory and original imagery. The browser handles navigation, physics, sunlight, the noon gun and local saves. The live site combines the static game with a small Worker for private feedback.

## Sharing and feedback

The HTML includes Open Graph and Twitter card metadata before any scripts run. A 1200 × 630 JPEG at [play-valletta-share.jpg](https://playvalletta.com/play-valletta-share.jpg) supplies the artwork. The game does not preload it. [Artwork brief](social-preview.md)

Players can choose **Feedback** at launch, open **Send feedback** in the walking guide, or visit [the standalone form](https://playvalletta.com/feedback) without loading the game. The Worker accepts same-origin JSON at `POST /api/feedback`. It stores a topic, message, random reference, timestamp and delivery state in the private `feedback` table. The form collects no email address or device identifier. A retry using the same reference is safe. The public site cannot list reports.

Run `node scripts/build-worker.mjs` from `walk/` after the web checks. Publish the resulting `worker-dist` as `dist`, with `client/` served as static assets and `server/index.js` as the Worker. The Sites manifest preserves the project ID and declares `"d1": "DB"` with no static-only setting. Copy `walk/server/drizzle/` to the hosting checkout's root `drizzle/` before packaging. The feedback schema is in `walk/server/db/schema.ts`. Keep previously deployed migrations unchanged.

Configure `FEEDBACK_RECIPIENT` only as a server secret. Activate the destination once with [FormSubmit](https://formsubmit.co/help). The Worker forwards the message, topic and reference after saving. FormSubmit retains submissions for 30 days. The owner can inspect stored reports through Sites database tools even when email fails. A delivery status of `accepted` records a relay acknowledgment, not inbox delivery. Check `pending`, `activation`, `unconfirmed` and `rejected` rows separately. The local preview uses temporary SQLite data and skips the relay.

## Mobile update

On AVIF-capable browsers, four full-resolution surface normal maps reduce startup images from 5,894,434 to 5,444,215 bytes. The original WebP files remain as fallbacks. The estimated total with compressed text is 7.63 MB before fonts and nearby imagery.

On the mobile web path, paving tiles upload only the vertices they actually use. The renderer releases geometry for distant buildings after a grace period. A 548-position simulation including shadow draws estimated peak resident geometry at 340.4 MB, down from 458.8 MB. Geometry uploads over the route changed from 674.1 to 667.7 MB. Paving preparation and tracking added about 64 ms on the test machine and 0.81 MB of CPU-side data. These figures exclude texture memory and do not measure frame rate on a phone.

## What players download

The release checker measured the following sizes on the initial web release. MB uses 1,000,000 bytes. Figures describe files on disk unless compression is specified.

| Content | MB | When needed |
| --- | ---: | --- |
| Original image library | 838.54 | Development and the full-resolution local edition |
| Web image library, including all details and crops | 112.54 | Only if every image is requested |
| 17 shared maps and landmark images | 4.19 | Before play |
| 571 tiny street previews in one image | 1.71 | Before play |
| HTML, CSS, JavaScript and those starting images | 8.07 | Estimated first load with gzip for text |
| Same starting files with uncompressed text | 11.44 | On a host without text compression |
| Complete static deployment, including credits and downloads | 125.08 | Storage on the host |

The starting total excludes up to 0.13 MB of WOFF2 fonts, HTTP overhead and nearby detail images that begin loading as the scene opens. It is not a measured page-load time. The web library is about 87% smaller than the original imagery. A compressed image still occupies GPU memory after decoding. The game therefore limits both pixel dimensions and the number of close-up textures.

## How the release reduces load

- The web build resizes each image from its original, preserves orientation, creates 78 dedicated close-up crops and strips camera metadata from the WebP derivatives. Each derivative has a content hash in its URL. The album can display the uncropped composition. Credits and original files remain in the repository.
- Citywide preview textures remain visible during travel. Desktop streams up to four detail images at once and keeps up to 32 nearby. Touch and data-saving devices use two and 14. A failed download leaves its preview in place. Moving across the map discards late results for the old location.
- Web meshes retain full-precision positions and texture coordinates. Unit normals and in-range linear colours use half the original attribute storage. Distant masonry uses simpler indices. Whole batches can be skipped where continuous opaque walls obscure them.
- Auto varies the canvas resolution in response to sustained performance. Players can choose High, Balanced or Light under Controls and settings. The web build reduces the shadow map to 2048 pixels on desktop and 1024 on touch devices. Hidden tabs and modal panels pause rendering.
- Street construction yields between groups of buildings. All neighbourhoods still need to be built in memory. WebGL 2 with hardware acceleration is required. A low-memory phone can still run out of memory before the first frame.

These choices follow [MDN’s WebGL guidance](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) on memory budgets, draw batching and smaller rendering buffers.

## Mobile release

The second release keeps the source image sizes, crop coordinates and street geometry. It begins fetching the opening photograph, street atlas and two large normal maps alongside the game code. All 571 street previews use a single reusable upload canvas. The map opens with no street-detail rows until a player requests them. The initial 18 rows reuse the atlas and the search index covers all 716 viewpoints. Full images still load in the photo viewer.

Run `node scripts/profile-web.mjs` from `walk/` for a headless geometry report. The following development comparisons were made on the same machine. Timing varies under load. They exclude real browser drawing, GPU compilation and phone hardware.

| Check | Earlier implementation | Mobile update |
| --- | ---: | ---: |
| Compact district builder, two runs | 14.38–14.88 s | 10.76–12.15 s |
| Peak JS heap sampled at batch boundaries | 701–782 MB | 209–219 MB |
| City Gate, visible geometry buffers in a 390×844 view | 380 MB | 230 MB |
| Republic Street at x = 222, same view | 171 MB | 105 MB |
| Active pedestrian data sent for an update at City Gate | 1.86 MB | 0.148 MB |

The buffer figures sum distinct attributes and index arrays in the camera frustum. They exclude shadow passes and textures. The previous build’s portrait figures were measured before the new frustum and shadow checks. With those checks alone, City Gate used 371 MB. Repacking just the vertices referenced by distant façades brought it to 230 MB with identical triangles. This trades roughly 30 MB of additional CPU cache in a five-view run for smaller GPU uploads. Both the original geometry and conservative shadow casters remain available. The full city still needs substantial memory.

## Rendering checks for the first release

A headless comparison used the same city, camera positions, 63° field of view and 16:9 viewport with the normal distance rules enabled in both runs. These counts measure triangles in the camera frustum before and after removing batches fully hidden by intervening walls. They do not measure GPU time, extra shadow passes or frames per second.

| View | Without wall culling | Web edition | Reduction |
| --- | ---: | ---: | ---: |
| City Gate | 9,745,157 | 5,760,487 | 41% |
| Republic Street, model x = 222 | 8,824,982 | 3,472,348 | 61% |
| Republic Street, model x = 432 | 6,526,125 | 3,532,494 | 46% |
| St George’s Square | 4,922,176 | 3,887,693 | 21% |
| Upper Barrakka harbour view | 411,341 | 411,341 | 0% |

## Hosting decision

[Play Valletta](https://playvalletta.com/) runs on a Cloudflare-backed Sites project. Porkbun manages DNS for `playvalletta.com`. Keep both root A records and the verification TXT records in sync with the project's custom domain settings. The [original Sites address](https://play-valletta.philipmeng.chatgpt.site/) serves the same release. The browser keeps saved progress and preferences separately for each address.

The source and the public site have separate release histories. Pushing to GitHub alone does not replace the live game.

| Alternative | Fit |
| --- | --- |
| [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) | Preferred independent option if direct control of caching becomes important. Cloudflare lists static requests as free and unlimited. Those terms apply to its own service. Check the managed host’s terms separately. |
| [Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/) | The build is below the 25 MiB individual file limit. Upload the static directory or build from Git with the root set to `walk`, the command `npm run build:web && npm run check:web` and the output `web-dist`. |
| [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | Straightforward fallback for this public repository. The site fits the 1 GB published size limit. The 100 GB/month soft bandwidth limit makes long, image-heavy visits worth monitoring. Use a dedicated publishing branch with the contents of `web-dist` at its root and retain `.nojekyll`. |

When the host exposes cache controls, give fingerprinted `assets/` and `media/` [long immutable lifetimes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Cache-Control). Revalidate the HTML, credit files and geography downloads. Serve the complete release atomically and retain the previous release for rollback. Avoid preloading the entire photo library or precaching every street in a service worker.

## Release checklist

From `walk/` with Node.js 22.19 or a compatible later Node 22 release, run

```sh
npm ci
npm run build:web
npm run check:web
node --test --test-concurrency=2 tests/*.test.js
npm run preview:web
```

1. Compare the reported bootstrap and total sizes with the table. Investigate an unexplained increase, a missing image or a broken relative path. Keep the notices and downloadable geographic records together with the build.
2. Test free movement and 8× travel at City Gate, a shop photograph on Republic Street, map jumps and the salute view at `?view=salute`. Check the city on a phone as well as a desktop before promising performance for either.
3. Save the validated Worker and client build as a new hosting version, deploy it to the public audience, then check the live URL with no login. Verify a hashed script, an image, the credits, a deep link, the share JPEG and the feedback flow. Roll back by redeploying the prior saved version if a regression appears.
4. For a future performance pass, measure time to first movement, frame-time percentiles and peak memory on low-end devices. Compare City Gate, a dense shopping street and the open harbour using the same viewport. If city construction dominates, split distant decorative geometry into neighbourhoods while keeping the collision map and skyline available. If texture memory dominates, benchmark [KTX2 GPU textures](https://threejs.org/docs/pages/KTX2Loader.html) against the WebP path before adding a decoder.

