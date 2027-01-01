# Open Game UI Lab • Starter pack 01

Original image-generation assets, not private game content. Run by opening index.html in a modern browser; no API key, no install, no network calls. Switch themes and TH/EN, choose a screen, test start, loading, inventory, quest, victory/retry, and the original static-frame cutscene demo. Individual raster assets download below the preview. Gameplay HUD is a functional UI demonstration, not real game footage. Theme names are fictional.

- 6 themes: Cozy Thai storybook, Sci-fi rescue, Pixel RPG, Dark Fantasy, Pastel Arcade, Minimal Competitive — 82 cropped PNG components and 4 storyboard JPG frames (86 total). Last three high-resolution master sheets devote about 750px width to each component. Their live inventory placeholder text tokens and CSS backgrounds are intentional, not additional generated item art.
- Source sheets + exact prompt text for Mac ImageGen set: art/provenance.json. Windows original three backgrounds came from the existing Codex image generation runs; prompts in art/windows-prompts.json; additional atlases in art/provenance-more.json. No private project files, third-party game screenshots or logos.
- Sprites-manifest.json lists sources, crop rectangles, dimensions, alpha bounding boxes and SHA256. Crops are starting points; confirm edges/consistent button shape/9-slice insets before production. No claim of full visual QA or official accessibility certification.
- Text is live and can scale. Browser uses installed Thai/Latin fonts, so no font licenses bundled in this pack. Roblox cannot import TTF files: use native supported FontFace, automatic text sizing and wrap, test in Player. Source: https://create.roblox.com/docs/projects/assets#for-places and https://create.roblox.com/docs/production/publishing/accessibility ; Thai layout https://www.w3.org/TR/thai-lreq/.
- Code and art ownership/licensing: author-created examples with generated art. Code: MIT. Original art: CC BY 4.0 to the extent rights may be granted. See LICENSE and ASSETS-LICENSE.md.
- This is an initial public starter pack, not a completed production UI framework. See RESEARCH.md; run node test.cjs for 96 mock DOM tests and 86 asset checksum checks. Additional physical-device and visual QA is needed before shipping a game.


## ภาษาไทย

ชุดเริ่มต้น UI เกมแบบนำกลับมาใช้ได้ 6 สไตล์: ปุ่ม ภารกิจ คลังของ แถบโหลด HUD ฉากชนะและคัทซีน เปิด index.html เพื่อทดลองและดาวน์โหลดชิ้นภาพแยกพร้อม prompt และข้อมูลที่มา ไม่ใช่ภาพจากเกมจริงหรือเทมเพลตที่รับรองพร้อม production ตรวจภาพและข้อความบนเครื่องเป้าหมายก่อนใช้งานเชิงพาณิชย์
