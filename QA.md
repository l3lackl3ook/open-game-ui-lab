# QA ledger · ทดสอบอะไรแล้วบ้าง

## Local checks on 2027-01-01

| Scope | Result | Limits |
| --- | --- | --- |
| `node test.cjs` | 162 distinct mock renders across two languages, ten themes, eight common screens and one additional story. Twenty interaction flows including skip, failure, retry, inventory, depletion, victory, copy and clipboard fallback. | Executes the scripts declared in index.html against a minimal DOM. No browser layout, native keyboard events or OS clipboard. |
| `node tests/alpha.cjs --strict` | 85 PNGs decoded and compared row by row with their source rectangles. Four JPEG dimensions checked. All 89 hashes match. Zero crops touch an edge at alpha ≥ 18/255. | Lower-alpha pixels can exist. JPEG frames are lossy. Visual continuity still needs review. |
| `node tools/build.cjs --check` | 18 PNG records mapped to exact prompts. The no-fetch catalog matches the JSON. | Image generation is stochastic. No exact model or seed was provided. |
| Offline resource checks | Local links, referenced images, byte sizes, three 9-slice centers and source hashes verified. Lowest of seven sampled foreground/background token pairs was 8.50:1. | External Markdown links are parsed as URLs, with no availability guarantee. These samples exclude imagery, blending and browser styles. |
| `./tests/type.ps1` in PowerShell on Windows | 84 Leelawadee UI measurements. Seven fixtures × two weights × two sizes × three widths. Eight wrapped. Maximum ink height was 1.289 em. | Headless WPF measurements at 16 and 32 device-independent pixels. Text areas 294, 650, 550 approximate the fixture at 360, 768 and 1280 px. No browser pixel comparison or player study. |

The three TTFs pass 182 code point checks each and the Lab Score derivative passes 200 numeral-pair checks in Windows WPF. Reproduce with `node tests/fonts.cjs` and `./tests/score.ps1`. The SVG release contains 10,368 different outlines and placements after excluding color and labels. Check the downloaded archive with `python tests/badges.py ../game-badges.zip`.

The supplied starter snapshot reported browser spot checks on its earlier Cozy menu, Dark inventory and Pastel victory. The new interface has **no native browser or device screenshot sign-off**. No Studio or Player testing has been performed.

## Findings and reproduction

The starter crops had 12 perimeter contacts above the alpha threshold. Five had adjacent pixels at alpha ≥ 128 on both sides of the cut. They were the cozy heart, letter and lantern, plus the sci-fi back and loading controls. The revised source rectangles retain a gutter. The other three additions are wide plates extracted from a new sheet. `node tests/recrop.cjs` re-extracts these 15 files and updates their ledger, so run it only when intentionally rebuilding the assets. A second run on this setup wrote zero sprites. Compression can vary by Node/zlib version. Run `node tools/build.cjs` after intentional changes.

## Visual checks still needed

On a separate QA setup with Playwright for Python and Chromium already available, the optional command `python tests/screens.py ../lab-captures` opens an isolated headless browser, writes outside the repository and runs 120 width probes. It has not been run for this revision. The gallery and fast Node suite require neither package.

1. Open `index.html` at 360, 768 and 1280 CSS px. Review both languages and normal / Aa × 2. Repeat with actual browser zoom at 200%. Verify no page overflow and no clipped Thai marks.
2. Capture the storybook menu, inventory, disabled controls, focus, failed load, retry, HUD, quest and both outcomes. Save only the gallery viewport. Inspect corners on pale and dark backgrounds. Cross-check labels at 1× and 2× density.
3. Use Tab, Shift+Tab, Enter and Space. Verify that the story can be skipped, locked controls are skipped in tab order, item focus is restored and completion never steals focus from outside the scene. Check energy and caption announcements with a screen reader.
4. Disable clipboard access and copy a prompt. Confirm the full text is selected. Download an asset and compare its checksum with the crop ledger. Disable network access and repeat.
5. Report the actual device, browser, font, width, locale, zoom and observations without user identifiers. Keep screenshots out of commits unless their contents and rights have been reviewed.

ภาษาไทย · การวัดฟอนต์เป็นการตรวจตัวอักษรบน Windows เท่านั้น ยังต้องดูหน้าจอจริง โดยเฉพาะสระบนล่างและวรรณยุกต์เมื่อขยายข้อความ รวมถึงการกดปุ่มด้วยคีย์บอร์ดและโปรแกรมอ่านหน้าจอ
