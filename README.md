# Open Game UI Lab

**ภาพเกมพร้อมใช้ 10 แนว พร้อมพรอมป์ต้นฉบับและปุ่มภาษาไทยที่กดได้จริง**

Ten illustrated themes with live Thai and English controls. Six base kits plus four scenes with shared controls.

**[ลองเล่นบนเว็บ · Live gallery](https://l3lackl3ook.github.io/open-game-ui-lab/)** · [Full ZIP](https://github.com/l3lackl3ook/open-game-ui-lab/releases/latest/download/game-ui-lab.zip) · [10,368 SVG badges](https://github.com/l3lackl3ook/open-game-ui-lab/releases/latest/download/game-badges.zip) · [Thai + English fonts](https://github.com/l3lackl3ook/open-game-ui-lab/releases/latest/download/game-fonts.zip)

[![Six illustrated styles in Open Game UI Lab](showcase/six-designs.png)](https://l3lackl3ook.github.io/open-game-ui-lab/)

The [SVG builder](https://l3lackl3ook.github.io/open-game-ui-lab/#builder) combines 36 original vector symbols × 12 frames × 4 ornaments × 6 ranks. These are 10,368 editable combinations. [Browse the six SVG categories](VECTORS.md).

ไอคอน SVG ต้นฉบับ 36 รูป แยกหกหมวด ผสมเป็นตราเกมได้ 10,368 แบบ ดาวน์โหลดแยกจากไฟล์ PNG และ JPG ได้ ทดลองพิมพ์ภาษาไทยหรืออังกฤษด้วย [ฟอนต์เกม 3 แบบ](https://l3lackl3ook.github.io/open-game-ui-lab/#fonts)

[เปิดแกลเลอรีในเครื่อง · Local entry](index.html) · [Prompt cookbook](docs/cookbook.md) · [Design guide](docs/implementation.md) · [Evidence](RESEARCH.md) · [QA](QA.md)

| [Lantern Courier](art/cozy-background.png) | [Orbital Rescue](art/scifi-background.png) | [Night Gate](art/dark-background.png) |
| --- | --- | --- |
| ![A cat delivers a lantern by boat through a Thai riverside village](art/cozy-background.png) | ![Rescue craft centered in a cockpit reticle by an orbital ring](art/scifi-background.png) | ![Illuminated moth in a grimoire inside a gothic cathedral](art/dark-background.png) |
| เมนู · Storybook menu | สถานะ · Sci-fi HUD | ตำราเวท · Spellbook |

| [Moss Garden](art/pixel-background.png) | [Candy Cloud](art/pastel-background.png) | [Sprint Lab](art/minimal-background.png) |
| --- | --- | --- |
| ![Pixel inventory with nine items in a walnut cabinet](art/pixel-background.png) | ![Flying squirrel celebrates over a winged trophy](art/pastel-background.png) | ![A lime track crosses an ivory tile puzzle](art/minimal-background.png) |
| คลังของ · Pixel inventory | ผ่านด่าน · Arcade victory | โหลดเกม · Puzzle loading |

| [Rally](art/rally-background.png) | [Farming](art/farm-background.png) | [Survival](art/frost-background.png) | [Strategy](art/port-background.png) |
| --- | --- | --- | --- |
| ![Vintage car on a mountain road](art/rally-background.png) | ![Hen beside a pumpkin patch](art/farm-background.png) | ![Tent below the aurora](art/frost-background.png) | ![Sandstone port city](art/port-background.png) |

These previews show the source illustrations. Open the local gallery to see live type and controls.

## เริ่มในหนึ่งนาที

1. ดาวน์โหลดชุดไฟล์ทั้งโฟลเดอร์ แตกไฟล์ แล้วเปิด `index.html` ในเบราว์เซอร์ GitHub แสดงโค้ดเมื่อคลิกลิงก์ HTML โดยตรง ไม่ต้องติดตั้งโปรแกรม เรียก API หรือใช้กุญแจ
2. เลือกนิทานไทย กด **เริ่มเกม** ดูคัทซีนสี่เฟรมหรือกดข้าม จำลองข้อผิดพลาดแล้วลองโหลดใหม่ เปิดคลังของและเลือกไอเทม ลองใช้พลังจนหมดหรือส่งภารกิจเพื่อดูหน้าผลลัพธ์
3. เลือกภาพต้นฉบับเพื่อคัดลอกพรอมป์ หรือเลื่อนไปที่ชิ้นภาพเพื่อดาวน์โหลด PNG แยกปุ่มและกรอบ เปิด **Aa × 2** เพื่อตรวจสระและวรรณยุกต์บนปุ่ม
4. ก่อนใช้ภาพ ให้ใส่เครดิต ลิงก์แหล่งที่มาและสัญญาอนุญาต พร้อมระบุสิ่งที่แก้ไขตาม [เงื่อนไขงานภาพ](ASSETS-LICENSE.md)

## Quick start

Download the complete folder and open `index.html` locally. GitHub's HTML file viewer shows source code. Keep the folder structure intact. No build, network access, key or font installation is needed. Select **English**, then try the menu with Tab and Enter. The format filter describes the original scene orientation. All ten examples reflow for a narrow screen.

- **Choose a screen.** Eight shared screens cover menu, loading, HUD, inventory, quest, success, loss and retryable error. The storybook also has a four-frame cutscene with Next and Skip. Loading is a local simulation.
- **Get one asset.** [Wide gold button](sprites/cozy-wide.png) · [neon button](sprites/scifi-wide.png) · [pixel button](sprites/pixel-wide.png) · [gothic frame](sprites/dark-panel.png) · [pastel button](sprites/pastel-primary.png) · [minimal frame](sprites/minimal-panel.png).
- **Reproduce the handoff.** [18 PNG records](cookbook.json) map prompts to files. [89 derived records](sprites-manifest.json) identify 85 transparent PNGs and four static JPEG frames. [Design tokens](docs/tokens.json) include three measured slice guides. The original storybook, rescue and pixel kits include item sprites. The other inventories use live item names.
- **Check assumptions.** Generated HUD marks and the pixel cabinet are illustrative. Use live controls for changing state. The [three TTFs](fonts/README.md) include the Lab Score derivative of Chakra Petch. [Roblox adaptation](docs/implementation.md) uses a supported FontFace. No game engine project is needed to explore the demo.

## Verify or contribute

With Node 22.18 or later, run these commands at the repository root. No npm dependencies are required.

```sh
node test.cjs
node tests/alpha.cjs --strict
node tests/fonts.cjs
```

See [QA](QA.md) for coverage and limits, [how to contribute](CONTRIBUTING.md) and [the agent workflow](docs/cookbook.md) for safe iteration.

## Rights

[MIT](LICENSE) covers application code, documentation and metadata. [OFL 1.1](fonts/README.md) covers the fonts and Lab Score generator. Original generated artwork is offered under [CC BY 4.0](ASSETS-LICENSE.md) to the extent rights can be granted. For source records, limitations and a ready-to-adapt credit, see [provenance](docs/provenance.md). All fonts are OFL. No third-party game screenshots are included.
