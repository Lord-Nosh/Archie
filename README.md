[![Archie Studio · 3D room design and furniture comparison](examples/cover.png)](https://lord-nosh.github.io/Archie/)

<div align="center">

**[Open Archie Studio](https://lord-nosh.github.io/Archie/)** &nbsp; · &nbsp; [Download Archie.html](https://github.com/Lord-Nosh/Archie/releases/latest/download/Archie.html) &nbsp; · &nbsp; [Copy the Codex prompt](PROMPT.md) &nbsp; · &nbsp; [View the sample PDF](examples/guide.pdf)

</div>

# Archie Studio

Can you see the TV over your footboard? Will a wider sofa block the door? Try three layouts, look around from your pillow and price the pieces you would change.

**Start in your browser.** No account, API key or installation. Planning, product comparisons and exports work offline. Furniture recognition and visits to shops need a connection.

## Try your room

1. Choose **[Plan my room](https://lord-nosh.github.io/Archie/)** and select a slow walkthrough. Sweep across all four walls with the lights on. Keep personal details out of the frame.
2. Review the suggested furniture. Correct missed seats, storage and screens. Enter the measured width and depth in centimetres and choose **Create 3 layouts**.
3. Check **Measurements** for door and window offsets, furniture sizes and viewing heights. Try **Bed first**, **Sofa first** and **Corner desk**. **Reference** is a fourth editable starting arrangement.
4. Choose **Floor plan** to drag and turn furniture. Red outlines flag overlaps, walls or the door swing. In **3D room**, drag to orbit, Shift-drag to pan and use +/− to zoom. Click a piece to see replacements.
5. Use **Export → Offline planner** before closing the page. Reopen that file to resume. Use **PNG** for a single camera view or export all three layouts side by side.

> A walkthrough gives Archie colours and an initial furniture list. The three proposals use a rectangular bedroom template with two windows, one entrance and ten available furniture positions. Video does not establish exact scale, door positions or the current layout. Check all dimensions on site. The optional [Codex workflow](#build-a-custom-room-with-codex) covers different walls, openings and inventories.

[![Archie Studio showing a rotatable room and five design directions](examples/planner.png)](examples/planner.png)

## Try a style and compare prices

- **Styles** changes the finishes and lighting. Tap a colour to customise it. Compare daylight, sunset and night. **Try 5 matching pieces** applies a coordinated set to the active layout.
- **Shop** has 33 IKEA India listings. Compare the finish, price, dimensions and revised room total. For example, preview [GLOSTAD](https://www.ikea.com/in/en/p/glostad-2-seat-sofa-knisa-medium-blue-00488821/) or try a [MICKE desk](https://www.ikea.com/in/en/p/micke-desk-black-brown-00354275/). Open the product link to check availability and buy directly from the seller.
- **Shop → + Add** saves your own product to this project. Paste a public HTTPS link, enter the price and dimensions, choose a similar shape and adjust its colour. The planner does not scrape the store.
- **List** compares the three subtotals against your budget in ₹. Swap or remove items and download the shopping list with direct links. **Remove all swaps** returns to existing pieces. The public demo starts with a rug, lamp and plant. Video drafts start at ₹0.

[![Doorway view with the sofa catalogue, prices, dimensions and direct product links](examples/shop.png)](examples/shop.png)

Reference prices are a December 2026 snapshot. Stock, shipping, assembly and local offers can change. Models illustrate placement, finishes and size. A tint previews a custom finish and does not change the linked SKU. The list prices only the selected products. Check what each listing includes, especially bedding, electronics, styling and accessories. No checkout or payment takes place in Archie.

### Design references

| Style | Details to try | Inspiration |
| --- | --- | --- |
| Soft Nordic | Light wood, pale linen, restrained colours | [Pinterest on Scandinavian interiors](https://guide.pinterest.com/home-decor/scandinavian-minimalist-interior-design/) |
| Bombay green | Deep green, warm timber, softly contrasting fabrics | [Architectural Digest India on a Mumbai home](https://www.architecturaldigest.in/gallery/a-mumbai-home-with-wood-and-rattan-bedrooms/) |
| Mid-century | Walnut, moss and burnt orange | [Pinterest on mid-century colour](https://guide.pinterest.com/home-decor/authentic-mid-century-modern-color-palette/) |
| After hours | A dark work corner with warm local light | [Reddit · r/battlestations](https://www.reddit.com/r/battlestations/comments/1plwknn/) |
| Goan retreat | Clay, plaster and botanical accents | [Grazia India’s feature on design accounts](https://www.grazia.co.in/lifestyle/inspiration-to-craft-the-home-of-your-dreams-4963.html) and [Studio MoMo on Instagram](https://www.instagram.com/studio.momo/) |

Archie generates the illustrations from its 3D models. The links credit the design references. Some platforms may require sign-in.

## Build a custom room with Codex

Keep a downloaded copy of Archie and your room media in a private folder. Under **Plan my room**, include measurements and priorities, then copy the [prompt](PROMPT.md) into Codex with that folder open. A separate **Make a photo sheet** option extracts eight views locally for assistants that cannot read video. Review any material before sharing it.

## One room, three choices

[![Three overhead floor plans with the corresponding view from bed](examples/comparison.png)](examples/comparison.png)

| Example | What changes | What to check |
| --- | --- | --- |
| **Bed first** | The TV sits directly across from the pillows. | Can you see the bottom of the picture over the footboard? |
| **Sofa first** | The sofa faces the screen across the room. | How far must you turn to watch from bed? |
| **Corner desk** | Both screens move onto the side wall. | Can you read subtitles from farther away? |

[See the 3D workspace](examples/planner.png) · [Inspect the editable plan](examples/floor-plan.png) · [Read the five-page sample guide](examples/guide.pdf)

### What you can change

- Adjust room dimensions, openings, furniture footprints, viewing height, TV center and footboard height in centimetres.
- Check the floor plan, cutaway, bed, sofa, entrance and desk views. The dashed lines show direction. The perspective views show what gets in the way.
- Select furniture with a mouse, touch or the menu. Arrow keys move it 1 cm, **Shift + arrow** moves 5 cm, **R** rotates, and **Ctrl / Cmd + Z** undoes.
- Export a self-contained HTML file or a side-by-side PNG. For the five-page guide choose **Print or save PDF**, A4 landscape, and disable browser headers and footers.

### Privacy and limits

Archie has no accounts, analytics or upload endpoint. On selecting a walkthrough the browser downloads an optional detector runtime from the site and a model from Google Storage (roughly 17 MB in total). Those requests do not contain your video. The browser analyses 16 frames locally. If recognition fails, colour sampling and manual inventory selection are still available. A modern browser with WebGL gives the detailed view. Devices without it get a basic drawing.

The saved HTML contains your plan, sampled colours, product details and budget. It excludes the clip, extracted frames and private notes typed into the prompt. Opening an external link visits the seller or source. Sharing media with Codex is a separate user action. **Keep personal footage, saved files and measurements out of public repositories and issues.**

All published examples are fictional. Verify walking space, cupboard doors, outlets, cable reach and the view at eye level. Rugs and desktop accessories are decorative layers outside the floor collision check.

## Run or contribute

Open [index.html](index.html) locally after [downloading the source ZIP](https://github.com/Lord-Nosh/Archie/archive/refs/heads/main.zip). No server or build is required to use the planner.

Developers can rebuild the file with Node.js 20 or later.

```sh
node scripts/build.mjs
npm run check
```

Browser tests and example generation use Playwright. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, coordinates and the source map.

If Archie helped you avoid a heavy move, a GitHub star helps other people find it. [Suggest an improvement](https://github.com/Lord-Nosh/Archie/issues/new/choose) using a fictional example.

[MIT license](LICENSE) · [Third-party notices](vendor/README.md) · Built by [Lord-Nosh](https://github.com/Lord-Nosh)
