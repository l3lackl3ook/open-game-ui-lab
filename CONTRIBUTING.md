# Contributing · ร่วมพัฒนา

Start from a branch. Keep the offline entry point working with no installation, fonts, API keys, trackers or runtime requests.

1. State the player decision and the screen where it occurs. Record a before/after observation. Keep research findings separate from your own tests.
2. Use only new art you have permission to publish. Include exact prompt, provider, date, available model information, reference permissions, output size, intended reuse and limitations. Do not submit third-party game screenshots, logos, private paths, names of testers or secrets.
3. Record an asset source in the appropriate art JSON and update the catalog builder. List every derived crop with its source, rectangle, dimensions and hash. Keep text and game state live.
4. Run `node tools/build.cjs` after metadata changes, then `node test.cjs` and `node tests/alpha.cjs --strict`. See the [manual checklist](QA.md). Report device, locale, zoom and gaps. Avoid claiming accessibility certification.
5. Review `git diff --cached --stat`, `git diff --cached --check` and the actual staged changes. Confirm attribution and metadata for every new binary. Only submit code and writing under [MIT](LICENSE) and art you can offer under [CC BY 4.0](ASSETS-LICENSE.md). Preserve the [OFL notices](fonts/README.md) for fonts and font modifications. Indicate modifications and credit all applicable creators.

ภาษาไทย · ระบุว่าผู้เล่นต้องตัดสินใจอะไร แนบที่มาภาพและสิทธิ์ที่ตรวจได้ ทดลองคีย์บอร์ดและภาษาไทยทั้งขนาดปกติและขยาย แยกผลที่ตรวจเองออกจากงานวิจัย และอย่าใส่ข้อมูลผู้ทดสอบในไฟล์สาธารณะ
