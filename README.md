# Harvest Friends Continuum

Canon timeline, design notes, and standalone HTML viewers for the **Harvest Friends** (*Food Animals*) series. Each game in the series tells one slice of the same story, anchored around **Year 0** when the Green Ark seals.

**Live viewer:** https://willtran87.github.io/project-food-animals-continuum/ · [Overview](https://willtran87.github.io/project-food-animals-continuum/#overview) · [Subway map](https://willtran87.github.io/project-food-animals-continuum/#subway) · [Layout comparison](https://willtran87.github.io/project-food-animals-continuum/compare.html)

## Viewers

Open either HTML file directly in a browser (fonts and art are embedded, with no build step or server required):

| Canon timeline viewer (`timeline.html`) | Side-by-side layout comparison (`compare.html`) |
|---|---|
| ![Harvest Friends Continuum — interactive chapter timeline viewer](docs/screenshots/timeline.png) | ![Harvest Friends Continuum — side-by-side story chapters and game columns comparison](docs/screenshots/compare.png) |
| **To-scale series overview (`timeline.html#overview`)** | **Narrative thread subway map (`timeline.html#subway`)** |
| ![Harvest Friends Continuum — to-scale series overview with Year 0 Ark beacon](docs/screenshots/overview.png) | ![Harvest Friends Continuum — narrative thread subway map with transfer capsules](docs/screenshots/subway.png) |

## What is in this repo

| File | Description |
|---|---|
| [`TIMELINE.md`](TIMELINE.md) | Master canon timeline across the series: story order, Mermaid flow, age-by-age beats, side stories, recurring threads, and source pointers |
| [`STAYING_FRESH.md`](STAYING_FRESH.md) | Design outline for *Harvest Friends: Staying Fresh* (proposed, not canon) — real-time winter survival along the north road after *Revolt*, playable end-to-end in `project-food-animals-survival` |
| [`timeline.html`](timeline.html) | Self-contained interactive viewer: chapters, to-scale overview with 38-month **War Zoom**, multi-thread **Subway map**, thread grid, proposed diagram with hover-lit arrows, **Cast lens**, **Canon toggle** (`All 11` / `Core 7`), **Quick Search** (`/` or `Ctrl+K`), guided **`▶ Play` tour**, **Artwork Lightbox**, hover tooltips, and **Dark Archive / Warm Parchment** theme |
| [`compare.html`](compare.html) | Self-contained side-by-side layout comparison between story chapters (presentation view) and game columns (writing reference) |
| [`tools/check.mjs`](tools/check.mjs) | Zero-dependency hygiene check for viewer script syntax, offline self-containment, data integrity, orphaned screenshots, Markdown links, local path leaks, UTF-8 BOM, LF line endings, and trailing newlines |

## Series order at a glance

1. ***The Loaf That Never Ran Out*** (`animal-wars` opening storybook) — undated origin legend of the bread tortoise.
2. ***Food Animals: Revolt*** (`animals-revolt`) — before Year -3 *(proposed)*; Paz, Crumb, Kettle, Nori, Udon, and T.A.B.S.'s first refusal.
3. ***Food Animals Tactics*** (`project-food-animals-tactics`) — night of the breakout *(proposed)*; tactical road from Paddock 9 to Green Ark Central, breaking collars and building a sanctuary.
4. ***Staying Fresh*** (`project-food-animals-survival`) — winter on the north road *(proposed)*; real-time survival march behind the column toward the harbor lights.
5. ***Off the Menu*** (`animals-battle`) — 38 months before Year 0 to Year 0; the culinary Titan war and the sealing of the Green Ark.
6. ***Project Animal Food Fight*** (`animal-food-fight`) — Year 184; the waking and the fall of the Overmind.
7. ***Harvest Protocol*** (`harvest-protocol`) — about Year 185; the Long Table and severing the Chorus.
8. ***Harvest Friends TCG: The Ghost Press*** (`animal-card-collector`) — months after *Harvest*; Press-00 and opening the Ark onto the harbor.
9. ***Loafing Around*** (`project-loafing-around`) — after *The Ghost Press* *(proposed)*; peaceful coastal valley bakery realizing *Recipe Zero*.
10. ***Food Wars*** (`animal-wars`) — automated war-frame training lab that kept running after the war *(proposed)*.

See [`TIMELINE.md`](TIMELINE.md) for the complete beat sheet and source file index.

## Checks

Run the zero-dependency repository check (also run by GitHub Actions CI):

```sh
node tools/check.mjs
```

## License

This repository is licensed under the [MIT License](LICENSE). The standalone HTML viewers (`timeline.html` and `compare.html`) embed the **Barlow Semi Condensed** font under the SIL Open Font License (OFL).
