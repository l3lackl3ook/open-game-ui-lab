# Provenance and reuse · ที่มาและการนำไปใช้

All 14 image sources were produced with hosted ImageGen on 2027-01-01. No external reference images were supplied. The service reported neither an exact model identifier nor a reusable seed. The [machine-readable source ledger](../cookbook.json) gives each original's exact submitted prompt, tool, pixel dimensions, measured aspect ratio, transparency, byte size, limitation, SHA-256 and derived paths. The named fictional games are examples.

| Files | Origin or transformation | Grant |
| --- | --- | --- |
| Three original background PNGs for cozy, scifi and pixel | [Codex ImageGen prompts](../art/windows-prompts.json) | Art |
| Three UI sheets and the storyboard PNG | [ChatGPT ImageGen prompts](../art/provenance.json) | Art |
| Dark fantasy, pastel arcade and minimal competitive UI sheets | [ChatGPT ImageGen prompts](../art/provenance-more.json) | Art |
| Three additional scene PNGs and wide-buttons.png | [Codex ImageGen prompts](../art/extended-prompts.json) | Art |
| Every PNG under sprites/ | Lossless rectangular RGBA extraction from the named sheet. See the [per-file crop ledger](../sprites-manifest.json). | Art |
| Every JPG under sprites/ | Four supplied storyboard frame crops with lossy encoding. Original JPEG encoder settings unavailable. | Art |
| index.html, app.js, style.css, all scripts under tools/ and tests/, test.cjs | Project-specific UI and checks | MIT |
| All Markdown and JSON, including art/ prompt records | Project writing and data. External links retain their own terms. | MIT |
| catalog.js and cookbook.json | Generated locally from the project records by [the builder](../tools/build.cjs) | MIT |
| LICENSE | Standard MIT text with project notice | [MIT](../LICENSE) |

For any component, look up the relative path in the crop ledger, then find `art/` plus its `source` in the source ledger. Pixel rectangles use exclusive right and bottom coordinates. The art grant is [CC BY 4.0](../ASSETS-LICENSE.md) only to the extent the owner may grant rights. The technical catalog records that grant per source. The text fields in JSON remain MIT. Keep provenance metadata with redistributions and add credit near the downloadable files or in game credits.

**Credit example** (edit the change statement to match your use)

> “Lantern Courier” artwork by Maythas Bodkennari / [Open Game UI Lab](https://github.com/l3lackl3ook/open-game-ui-lab), generated with ChatGPT/Codex ImageGen. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes include cropping the menu button and adding live Thai text.

ถ้านำไปใช้โดยไม่แก้ไฟล์ ให้เปลี่ยนประโยคสุดท้ายเป็น “ใช้ภาพต้นฉบับโดยไม่ดัดแปลง” ระบุผู้สร้าง แหล่งที่มา และสัญญาอนุญาตเสมอ

## Scope of the rights review

The [OpenAI Terms of Use, Content](https://openai.com/policies/terms-of-use/) and [Services Agreement, section 4](https://openai.com/policies/services-agreement/) describe rights between provider and customer subject to applicable law, including caveats about similar outputs. The applicable agreement depends on the account. These terms do not establish copyrightability or exclusivity everywhere. The project owner authorizes the art grant to the extent of available rights. [CC BY 4.0 legal code](https://creativecommons.org/licenses/by/4.0/legalcode) defines the downstream conditions. Check any marks, third-party rights and changes before your own release. No font files are redistributed.
