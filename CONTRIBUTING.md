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
| `src/render.js` | Software 3D renderer, furniture geometry and cameras |
| `src/ui.js` | Editing, undo, size controls and saved HTML |
| `src/start.js`, `PROMPT.md` | On-device video sampling and the prompt handoff |
| `src/report.js`, `src/export.js` | Printable guide, image export and print frame |
| `src/*.html`, `src/*.css` | Interface, dialogs, responsive styles and print layout |

Coordinates are centimetres from the inside upper-left corner of the plan. X increases rightward and Y downward. Each placement is `[x, y, quarterTurns]`. At zero turns the front faces down the plan. Odd turns swap width and depth. Each camera and both renderers must agree on orientation.

Changing the room shape, door wall or furniture types requires matching changes to the drawing, collision rules, views, controls and exports. Check the full set of presets and a saved copy on desktop and mobile.

## Pull requests

Keep the runtime self-contained. Include a small reproducible example or regression test. For visible changes, show the revised view at a desktop and a phone width. Use only fictional rooms and generated test footage. Review staged files before pushing. Check the files even when an ignore rule is present.
