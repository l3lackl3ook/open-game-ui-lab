# Game icons · ไอคอนเกม SVG

## Badge combinations · ตราเกม 10,368 แบบ

The [badge builder](https://l3lackl3ook.github.io/open-game-ui-lab/#builder) combines
36 base icons, 12 frame silhouettes, four ornaments and six ranks. The pips show
the level without relying on hue. These are programmatic variations of 36 symbols.
The full ZIP contains each composition once. Its folders identify the icon category
and symbol, and filenames give one-based frame, ornament and level numbers.
The [main project](https://github.com/l3lackl3ook/open-game-ui-lab) includes
the editable renderer and base symbols. To rebuild, run
`node tools/badge-pack.cjs ../game-badges.zip` in the repository root.

ใน ZIP เลือกโฟลเดอร์หมวด แล้วเลือกสัญลักษณ์ ตัวอย่างชื่อไฟล์
`frame-01-mark-1-level-3.svg` คือกรอบโล่ ปีก ระดับสาม ปรับสีด้วยการแก้ค่าสีใน SVG ได้โดยตรง

The [vector manifest](vectors/index.json) lists 36 individual SVGs, their English and Thai labels, and SHA-256 hashes. Each group contains six icons.

| Category | หมวดหมู่ | Example |
| --- | --- | --- |
| [Navigation](vectors/navigation/) | การนำทาง | Quest journal |
| [Status](vectors/status/) | สถานะ | Health |
| [Inventory](vectors/inventory/) | คลังของ | Treasure chest |
| [Combat](vectors/combat/) | การต่อสู้ | Magic wand |
| [World](vectors/world/) | โลกในเกม | Checkpoint |
| [Controls](vectors/controls/) | การควบคุม | Gamepad |

## Origin and credit

The project created these line drawings directly as SVG geometry with Codex on 2027-01-01. The shapes use paths, circles and rectangles. There are no embedded raster images, external icon packs, fonts, scripts or referenced resources. The project owner offers the drawings under [CC BY 4.0](ASSETS-LICENSE.md) to the extent rights may be granted. The manifest follows the project's MIT terms for metadata.

Sample credit for a modified icon

> “Health” icon by Maythas Bodkennari / [Open Game UI Lab](https://github.com/l3lackl3ook/open-game-ui-lab), drawn with Codex in SVG. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changed the stroke color.

## Using the files

Each drawing uses a 24 × 24 viewBox, rounded corners and a 1.8-unit stroke. Start at 24 or 32 CSS pixels. A button can use a larger hit area. For inline SVG set the parent's CSS color. For external image files edit the root stroke value before bundling. An external SVG loaded with an img element does not inherit the surrounding text color.

Use meaningful Thai or English labels from the manifest. With a visible text label on the same button, give a decorative image an empty alt attribute. On an icon-only button add an accessible name such as “หยุดชั่วคราว” to the button. When repeating inline SVGs give title identifiers unique values and update aria-labelledby to match. Check contrast on both dark and light backgrounds.

ไอคอนทั้งหกหมวดเป็นไฟล์เวกเตอร์แยกชิ้น ใช้ได้โดยไม่ต้องติดตั้งฟอนต์ หากวางเป็นภาพบนพื้นเข้ม ให้เปลี่ยนสีเส้นที่ค่า `stroke` ในไฟล์ก่อนใช้ ระบุเครดิตตามตัวอย่างและแก้ข้อความอธิบายการเปลี่ยนแปลงให้ตรงกับงานจริง
