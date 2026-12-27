# Working on Archie

Open `index.html` directly for a quick look. To change the app, edit the sources and regenerate that file. Commit the source and the generated HTML together.

## Local checks

Node.js 20 or later runs the builder and model tests without packages.

```sh
node scripts/build.mjs
npm run check
```

For browser tests and example rendering, install the development dependency and a Chromium browser.

```sh
npm install
npx playwright install chromium
npm test
npm run examples
```

If Chrome is already installed, you can set `CHROME_PATH` to the browser executable and skip the browser download. Browser checks run headlessly. Local screenshots and test downloads go to the ignored `artifacts/` directory.

## Where things live

| File | Purpose |
| --- | --- |
| `src/example.js` | Fictional dimensions, inventory and four placements |
| `src/model.js` | Coordinate transforms, distances, rotations, overlaps and the door arc |
| `src/plan.js` | SVG floor plan and labels |
| `src/materials.js`, `src/furniture.js`, `src/scene.js` | Procedural meshes, textures, lighting and cameras |
| `src/render.js` | Basic software fallback for devices without WebGL |
| `src/design.js`, `src/interact.js`, `src/custom.js` | Styles, shopping, private products and camera interaction |
| `src/catalog.js`, `src/thumbs.js` | India catalogue, design references and generated illustrations |
| `src/scan.js`, `src/layouts.js` | On-device detection, colour sampling and placement |
| `src/ui.js` | Editing, undo, size controls and saved HTML |
| `src/start.js`, `PROMPT.md` | On-device video sampling and the prompt handoff |
| `src/report.js`, `src/export.js` | Printable guide, image export and print frame |
| `src/*.html`, `src/*.css` | Interface, dialogs, responsive styles and print layout |

Coordinates are centimetres from the inside upper-left corner of the plan. X increases rightward and Y downward. Each placement is `[x, y, quarterTurns]`. At zero turns the front faces down the plan. Odd turns swap width and depth. Each camera and both renderers must agree on orientation.

Changing the room shape, door wall or furniture types requires matching changes to the drawing, collision rules, views, controls and exports. Check the full set of presets and a saved copy on desktop and mobile.

## Pull requests

Keep basic planning self-contained. The optional recognition model loads only when someone chooses a walkthrough. Serve the repository over HTTP when testing that path. Other browser tests reject unexpected network requests. For catalogue changes use a new numeric ID, the exact Indian product page, listed outer dimensions in cm, finish and a dated price. Rebuild with `node scripts/build.mjs`, then run `npm run thumbnails` in a WebGL-capable browser and check `npm run examples`. Review the [third-party notices](vendor/README.md) when updating dependencies.

Include a small reproducible example or regression test. For visible changes, show the revised view at a desktop and a phone width. Use only fictional rooms and generated test footage. Review staged files before pushing. Check the files even when an ignore rule is present.
