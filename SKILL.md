---
name: cinematic-html-deck
description: >-
  Create reusable offline interactive HTML presentations, thesis defenses, research
  talks, portfolios and product pitches. Use for HTML slides, 翻页笔演示, 答辩,
  金翎, 朱墨, 错版, 紫晶光室, 青绿山河, 磁力构成, 晴海放映, 朱雀, 蓝手电, timed speaking scripts and printable 16:9 handouts.
---

# Cinematic HTML Deck

Create a single-file presentation that works offline. Preserve the user's language, audience and substantive claims. Use the user's supplied evidence. Label illustrative data clearly, and remove template filler before delivering a final talk.

## Director edition

Use the shared renderer for all nine looks. Let the chapter names and the supplied argument drive the index, steps and quantitative figures. Preserve the chapter links, units, evidence and original order on a theme switch. The nine scripts in src/editions.cjs are fictional QA fixtures only. Never copy their claims or numbers into a user’s talk. Preview the index, process and charts in the studio using 九套试映 → 沿用当前讲稿. The V key opens the separate overview.

## Select a visual system

Use the [studio](templates/Cinematic-Deck.html) and its [model reference](references/studio.md). The studio contains nine styles, with one active at a time. Honor a requested style. Otherwise automatically choose one style based on topic, audience, evidence and mood. Do not ask the user to pick. Include audience and purpose in your local working model if known. Use the offline auto selector by default. If its keywords miss the meaning of the source, use the matching explicit style name. Preserve the recognizable silhouette, readable negative space and accessible interactive controls.

| Style | Build name | Bespoke architecture, chrome & transitions |
| --- | --- | --- |
| 金翎 | kin | Monumental top-split layout, 3-panel standing folding-screen steps, bottom-right quarter-circle radial gold fan-arc dock, 15-blade opening fan gauge, and gilded radial fan transitions. |
| 朱墨 | folio | Symmetrical 50/50 bound book spread with vertical center binding gutter shadow, right-edge die-cut vertical paper folder tabs, peelable woodblock stamp buttons, and 3D book-spine hinge & page-flip transitions. |
| 错版 | offset | Left-edge 192px brutalist poster index rail, 4-corner `+` printer registration marks, boxed cobalt/acid-yellow headers, peelable sticker controls, and 16×9 dithered pixel-grid risograph dissolves. |
| 紫晶光室 | prism | Top constellation node-graph HUD, right-edge fluted liquid-glass refraction strips, 3D iridescent holo-tilt cards, magnetize particle CTA, wavelength telemetry dock, and chromatic prism laser sweeps. |
| 青绿山河 | ink | Far-left vertical calligraphy ink scroll-spine with red seal progress, top-right draggable jade light-pull cord (day/night scroll switch), horizontal river-scroll process track, and organic ink-bleed reveals. |
| 磁力构成 | swiss | Dieter Rams machined aluminum faceplate with 4 corner slotted screws, recessed bottom keyboard-synced 3D physical keycap console, interactive draggable knurled rotary dial, 60-tick perimeter chronometer, and 1px light-line breaker transitions. |
| 晴海放映 | solar | Top monospace projector timecode, horizon-bisected cinema composition, bottom edge-to-edge perforated 35mm filmstrip scrubber with live playhead, hold-to-fill tide CTA, and 8-blade 35mm camera aperture shutters. |
| 朱雀 | zhuque | Unobstructed lacquer/silk stage with compact bottom-right lacquer corner dock, 3D molten-gold tilt surfaces, eclipse eye premiere, curl-wind ember particle scatter, and vermilion wing-trace cuts. |
| 蓝手电 | beam | Electric cobalt riso hand-drawn notebook + live aimable flashlight cover beam, top floating blue pill chapter bar with interactive page spotlight toggle (`🔦 聚光`), 5 hand-drawn blue-pencil sketches panorama, and 3D isometric cubes flip wave transitions. |

In addition to the 9-theme unified studio (`templates/Cinematic-Deck.html`) and the four standalone flagship galleries (`01`–`04`), a full 21-beat desensitized academic defense edition preserving the original hand-drawn blue-flashlight notebook layout, dual magnifying loupe, smooth vertical timeline, 3D counterfactual switch, and 5 bespoke Anime.js transitions is provided at [cobalt-flashlight-defense.html](templates/cobalt-flashlight-defense.html).

The four [standalone examples](templates) retain their own controls. For the optical bench, folding letter, mechanical dial or cassette specifically, customize a copy of its standalone HTML. Use the shared editor when switching a deck across visual systems.

For a fully bespoke layout, a minimal [starter shell](templates/deck-shell.html) is also available. Read [visual systems](references/visual-systems.md) for additional directions. These references describe several possible engines. For the studio, keep its built-in Canvas and Web Animations implementation. It runs offline without an external library.

## Plan the talk

1. Extract the main question, evidence, limitations, takeaway and next action. Use the supplied time limit and audience. Ask only for essential missing information.
2. Map each screen to one point. Separate slide count from click count. Follow [clicker beats](references/clicker-beats.md). Allow extra presses for a data reveal, inspection, switch or comparison. Make the references traceable to the supplied documents.
3. Choose two to four interactions that expose evidence. Use the [interaction guide](references/micro-interactions.md). For example, a loupe can inspect a figure and a scan can pinpoint discrepant rows. Retain navigation, keyboard controls and reduced motion. Remove nonessential examples.
4. Plan a distinct chapter change for each major boundary. Prefer the automatic motif sequence. For a fixed cue, choose one of the seventeen manual effects in [studio.md](references/studio.md). Keep the title hold and input timeout. For a custom Anime.js implementation, see [transition notes](references/transitions-anime-v4.md).

## Build the artifact

- For a reusable editor, deliver a copy of `templates/Cinematic-Deck.html`. Its `model` JSON contains `theme` and `doc`. Set auto to true for automatic choice. For an explicit style set auto to false and theme to its 0–8 index in the table.
- For a finished presentation, clone the first example from `src/data.cjs`, replace its content, and write a UTF-8 JSON file outside the source tree. Preserve all required chapter and slide keys. Use local PNG, JPEG or WebP data URLs for custom figures. Do not copy unrelated files or external scripts into the artifact.
- Run `node scripts/build.cjs talk.json auto talk.html` from this skill directory, substituting the intended paths and style. It embeds only the chosen art and removes the authoring panel. With no Node.js runtime, edit the model in a working copy of the offline HTML and use its export control. Escape less-than characters in model strings as `\u003c` before inline insertion.
- To change the shared source, edit `src/` and `assets/`, then run `node scripts/build.cjs` followed by `node scripts/check.cjs`. Avoid modifying the user's installed copy for a one-off talk.

## Verify and deliver

Open the resulting HTML in a browser offline. Verify every beat at 1280×720 and 1440×900. Confirm image rendering, active chapter, first and last screens, clicker navigation, direct jumps, timer, transitions and no stuck input on repeated presses. Check long headings, subtitles, units and source labels for overlap. Split dense screens as needed.

For a PDF, use print mode `?print=1` or the [Windows PDF script](scripts/export-pdf.ps1). Expect exactly one 16:9 page per screen. For a timed script or Q&A handout, use the [script guide](references/print-and-script.md), label each advance and allow for transitions and pauses. Report which files were produced and any untested behavior.

## Chapter plates

Statement and quote screens use the live section name, title and body. The first three other screens in that section become direct links in document order. Use a short heading and one spoken paragraph. Avoid placing essential content only in a link. Links are omitted on paper. Closing credits link back to index, summary and references when available, except for the dedicated Zhuque finale. Preserve the seven chapter records, including opening and closing. Keep artwork in assets and private material outside this tree. Rebuild after modifying src/interlude.js or src/interlude.css. Test the real HTML with and without reduced motion in addition to the simulated clock.

## Reading paired evidence

Use bars for up to four paired numeric observations on one scale. Set a, b, unit and items as [label, first, second] rows. Keep units outside the two plain decimal fields. Use a single short line for series names. Split larger sets into several slides. The guide control overlays a theme-specific reading aid. Absolute-difference sorting changes the view only. Select a row to hear or read the original values. Percent differences are percentage points. For summary, supply three [heading, detail] pairs and keep each detail to two short lines. The all-notes switch reveals the complete summary and the printed copy always includes all notes. For mobile presentation prefer landscape. Check new custom content in the real exported HTML before delivery.

## V3 演示说明

沿用原数据结构。单数字页可逐步切换两项读数，扫描表建议每页至多五行，参考资料建议至多三项。蓝手电可逐条或全部显影，晴海放映可前后逐条检查，磁力构成可用方向键调节读数选择。双图对照支持拖动、键盘微调与居中。导出前应核对实际内容在目标字体下的排版，尤其留意长数字和长来源。
