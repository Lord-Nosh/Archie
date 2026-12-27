[![Archie, an offline 3D room planner with three layouts and six views](examples/cover.png)](https://lord-nosh.github.io/Archie/)

<div align="center">

**[Open the live planner](https://lord-nosh.github.io/Archie/)** &nbsp; · &nbsp; [Download Archie.html](https://github.com/Lord-Nosh/Archie/releases/latest/download/Archie.html) &nbsp; · &nbsp; [Copy the prompt](PROMPT.md) &nbsp; · &nbsp; [View the PDF](examples/guide.pdf)

</div>

# Archie

Will the footboard block the TV? Can the desk chair roll back without hitting the bed? **Archie lets you check before you lift anything.** Move furniture in a floor plan, then look around from the places you actually use.

The planner runs in a browser as one HTML file. It works offline with no account, installation or API key. The optional [Codex workflow](#use-your-own-room) turns a walkthrough into a customized version.

## Try it in 30 seconds

1. [Open Archie](https://lord-nosh.github.io/Archie/). Pick **Bed first**, **Sofa first** or **Corner desk**. **Current** shows the starting arrangement.
2. Select **Floor plan**. Drag the desk chair across the room. A red outline flags furniture overlaps, walls or a blocked door.
3. Select **Bed** or **Sofa** to see whether the chair blocks the TV. Switch to **3D room** and rotate the cutaway.
4. Choose **Export → Offline planner** to keep your edits. Open the downloaded file to pick up where you left off.

> Edits live in the open page. Export a copy before closing or reloading it.

## Use your own room

**With a video or photos**

1. Open **Plan my room** and download `Archie.html` into a new, private folder.
2. Film a slow sweep from the doorway. Capture every wall, the door swing and both sides of large furniture. Add the video to the folder. Photos from opposite corners work too.
3. Enter a known measurement and your priorities, then choose **Copy prompt**. You can also use [PROMPT.md](PROMPT.md) directly.
4. Open the folder in Codex and paste the prompt. Codex needs access to the images or video to adapt the example. Ask it to keep your actual furniture and verify estimated dimensions before moving anything.

If your assistant cannot read video, choose **Make a photo sheet** in the planner. Your browser samples eight views locally. Review the JPG and share it instead of the clip.

**Without an AI assistant**

Use **Measurements** to adjust the sample, then position pieces manually. The example uses one rectangular bedroom, two windows, a right-hand door and ten pieces of furniture. Different room shapes, openings or inventories require adapting the template.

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

The static planner has no analytics, upload service or server-side model. Choosing a video only creates a local frame sheet. Codex interprets the media you choose to share in a separate step. Check frames for faces, screens, documents and addresses. **Keep personal footage, measurements and saved room files out of public repositories and issues.**

All published examples use a fictional room. Estimated dimensions and simplified 3D geometry can differ from reality. Check walking space, cupboard doors, outlets, cable reach and the actual view at eye level.

## Run or contribute

Open [index.html](index.html) locally after [downloading the source ZIP](https://github.com/Lord-Nosh/Archie/archive/refs/heads/main.zip). No server or build is required to use the planner.

Developers can rebuild the file with Node.js 20 or later.

```sh
node scripts/build.mjs
npm run check
```

Browser tests and example generation use Playwright. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, coordinates and the source map.

If Archie helped you avoid a heavy move, a GitHub star helps other people find it. [Suggest an improvement](https://github.com/Lord-Nosh/Archie/issues/new/choose) using a fictional example.

[MIT license](LICENSE) · Built by [Lord-Nosh](https://github.com/Lord-Nosh)
