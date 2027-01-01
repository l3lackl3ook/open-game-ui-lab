# Research and design guardrails

Independent original fictional examples, not copied game interfaces; this is a
starter library, not a controlled usability study.

- [W3C Thai Layout Requirements](https://www.w3.org/TR/thai-lreq/): test Thai
  diacritics, line breaks and mixed scripts; render localized labels as live
  text rather than generating glyphs into raster art.
- [Roblox assets](https://create.roblox.com/docs/projects/assets#for-places),
  [9-slice UI](https://create.roblox.com/docs/ui/9-slice),
  [accessibility](https://create.roblox.com/docs/production/publishing/accessibility):
  separate art from native text; test scalable panels and preferred text size.
- [Xbox accessibility guidance: text display](https://learn.microsoft.com/en-us/gaming/accessibility/xbox-accessibility-guidelines/101):
  test legibility in context, preferences and contrast; avoid tiny baked-in text.
- [Anuphan](https://github.com/google/fonts/tree/main/ofl/anuphan) and
  [Noto Sans Thai](https://github.com/google/fonts/tree/main/ofl/notosansthai):
  possible live-text fonts for web, available under their upstream OFL terms.
  Not bundled; preserve upstream license and validate target platform support.
- Suggested iteration: generate blank isolated assets with consistent margins,
  preserve source resolution, crop alpha, test normal/hover/pressed/disabled,
  use separate UI state logic, and test at actual device pixel density.
- Compare visual hierarchy with usability tests across novice/expert and
  different game genres; not every HUD pattern suits every genre.
  Research starting points:
  https://www.sciencedirect.com/science/article/pii/S1071581915001779
  and https://discovery.ucl.ac.uk/id/eprint/1470398/ .

The project includes functional controls, Thai/English fixtures, original
generated art, exact generation prompts where recovered, and SHA-256 checks.
It does not establish compliance, usability score, or game performance.
