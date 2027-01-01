# Game UI evidence notes · อ่านหลักฐานก่อนออกแบบ

**โจทย์ทดลอง** เมื่อผู้เล่นต้องเลือกไอเทมภายในไม่กี่วินาที ภาพควรช่วยให้มองเห็นอะไรเป็นอันดับแรก และข้อมูลไหนต้องเปลี่ยนตามสถานะเกม?

The studies below describe other systems and participants. The design exercises at the end are proposals. This gallery makes no comparative claim about generators and reports no player study.

## What the studies found · ผลจากงานวิจัย

| Question | Evidence | Limit |
| --- | --- | --- |
| Can a prompt describe a screen? | Wei et al. (2023) combined text descriptions and UI components to generate mobile mockups in [UI-Diffuser](https://arxiv.org/abs/2306.06233) (DOI 10.1109/RE57278.2023.00035). | Preliminary prototyping work. A plausible picture leaves focus order, hit areas and state transitions untested. |
| Should every value go in a HUD? | In [four first-person shooter experiments (PDF)](https://www.cas.mcmaster.ca/~carette/publications/An-empirical-comparison-of-first-person-shooter-information_2018_Entertainme.pdf), Peacocke et al. (2018, DOI 10.1016/j.entcom.2018.01.003) found better health monitoring with a HUD. For ammunition, players performed best with cues in the game world. | The tasks and genre matter. Test each cue against the decision it supports. |
| Does a permanent HUD help? | [Caroux & Isbister (2016)](https://www.sciencedirect.com/science/article/pii/S1071581915001779), DOI 10.1016/j.ijhcs.2015.11.001, found that organization and composition affected player experience differently by genre and expertise across two experiments. | A persistent display can help orientation. Test the decision and the player group. |
| Does hiding a HUD always help immersion? | [Iacovides et al. (2015)](https://discovery.ucl.ac.uk/id/eprint/1470398/), DOI 10.1145/2793107.2793120, observed greater cognitive involvement and control among experts in one shooter comparison. | A result for experienced players in one environment cannot establish a general advantage for hidden controls. |
| Will a bright button get noticed? | In [a mobile eye-tracking study](https://arxiv.org/abs/2101.09176), Leiva et al. (2020, DOI 10.1145/3379503.3403557) examined 30 participants and 193 screens. Text, images and location drew attention more reliably than color or size in that sample. | Gaze alone cannot show whether a player understood the action. The study examined mobile interfaces. |
| Do Thai letterforms affect reading? | Mangas et al. (2026, DOI 10.34314/ees21w97) [compared two custom Thai typefaces](https://journals.uc.edu/index.php/vl/article/view/8972). Readers could identify the looped design at smaller sizes. The difference in reading speed between those designs was statistically inconclusive. | These results apply to the faces tested. Check the actual font with Thai readers. |

**นำไปใช้** ให้ผู้เล่นลองหาค่าพลังชีวิตและเลือกไอเทมจริง แยกผลว่าเห็นตำแหน่ง อ่านชื่อถูก และกดถูกหรือไม่ เพราะแต่ละอย่างอาจมีปัญหาคนละจุด

## Standards and implementation guidance · เกณฑ์ที่ตรวจได้

- **Web controls.** [W3C WCAG 2.2, 2024 edition](https://www.w3.org/TR/WCAG22/) sets AA contrast thresholds of 4.5:1 for ordinary text and 3:1 for large text (1.4.3). Check the background immediately behind each label. Support 200% text resize (1.4.4), prefer live text (1.4.5) and show keyboard focus (2.4.7). The AA pointer target minimum is 24 × 24 CSS pixels with exceptions including spacing (2.5.8). These checks cover only part of WCAG.
- **Game display size.** [Microsoft XAG 101, archived 2026 guidance](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101) measures rendered letter body height. Its 1080p examples give 18 pixels for PC and 26 for console. Viewing distance matters. A CSS font size of 18px does not guarantee 18 pixels of visible glyph height.
- **Thai line layout.** [W3C Thai Layout Requirements (2026 draft)](https://www.w3.org/TR/thai-lreq/) is a design reference. Test mixed scripts and narrow line breaks in the target engine.
- **Thai shaping.** [Unicode 17, chapter 2](https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-2/) and [chapter 16](https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-16/) (2025) describe how a tone mark can sit above a vowel and how some signs extend below a consonant. Check both edges of the line box. ทดสอบคำว่า **พื้นที่** และ **กู้คืน** ในปุ่มแคบและตอนขยายตัวอักษร ดูว่าสระกับวรรณยุกต์ครบทุกตัว
- **Optional font sources.** [Noto Sans Thai](https://github.com/notofonts/thai) ([license](https://raw.githubusercontent.com/google/fonts/main/ofl/notosansthai/OFL.txt)) and [Noto Sans for Latin](https://github.com/notofonts/latin-greek-cyrillic) ([license](https://raw.githubusercontent.com/google/fonts/main/ofl/notosans/OFL.txt)) carry 2022 notices under SIL OFL 1.1 (2007). When redistributing font software, keep the applicable copyright and license with it and check any reserved names before modifying. A title painted into a bitmap supplies no installable font.

## Generation and reproduction · ทำซ้ำอย่างไร

[OpenAI’s 2025 release notes for 4o image generation](https://openai.com/index/introducing-4o-image-generation/) identify risks with multilingual lettering and dense small text. This is a vendor report for a specific release. It does not identify which model produced a given gallery file.

[PyTorch’s 2026 reproducibility notes](https://docs.pytorch.org/docs/2.16/notes/randomness.html) document how identical seeds can yield different results across devices. This illustrates a general engineering risk without assuming a particular hosted implementation. [W3C PROV-O (2013)](https://www.w3.org/TR/prov-o/) describes linking inputs, activities and resulting files.

**Lab practice.** Save the submitted prompt, date, known tool settings and actual dimensions. Mark unavailable model details as unknown. Keep a record of any crop or conversion. For exact reuse, pin the reviewed file to a commit and verify its checksum. Treat each new generation as a fresh candidate.

## Try a small comparison · แนวทางทดลองเอง

1. Hold the art, label and controls fixed. Change only the background behind the primary action from textured to solid.
2. At phone width and at desktop width, ask a player to find **กู้คืนพลัง 25 หน่วย** / **Restore 25 HP**. Alternate which version appears first. Record first selection, reading errors and completion time without names.
3. Repeat at 200% text size. Check the upper marks in **พื้นที่**, the lower vowel in **กู้**, and the Latin pairs **I/l/1** and **O/0**. Report viewport, font, zoom and counts alongside any observations.

เก็บผลแยกตามอุปกรณ์และภาษา หากยังไม่ได้ทดสอบกับผู้เล่น ให้ระบุว่าเป็นการตรวจหน้าจอเท่านั้น
