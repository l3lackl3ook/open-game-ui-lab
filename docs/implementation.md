# Live type and scalable controls · ข้อความจริงและกรอบยืด

A lettering illustration has one fixed raster appearance. It cannot supply glyphs, shaping tables or an installable font. Installable [OFL fonts](../fonts/README.md) are separate downloads. The label, selection, focus and game state are native HTML. The images are replaceable decoration.

## Typography and contrast

| Role | Starting size | Line height | Fixture |
| --- | --- | --- | --- |
| Title | 1.85 em | 1.45 | เรือส่งโคม / Lantern Courier |
| Panel heading | 1.55 em | 1.45 | ตั้งค่าเสียง / Sound |
| Action or body | 1 rem | 1.65 | น้ำขึ้นที่ท่าเรือ / High tide |
| Mixed status | 1 rem | 1.65 | ภารกิจ 3/10 · Save & Exit |

Test **พื้นที่**, **กู้คืน**, **จุดพักอยู่ใกล้สะพานด้านตะวันออก**, **๐๑๒๓๔๕๖๗๘๙ · 0123456789**, **I l 1 O 0**. Use real word breaking, allow vertical growth, avoid adding letter spacing to Thai and never split strings by code unit for wrapping. Check mark stacking, clipping, word boundaries, fallback glyphs, and line height in the shipped engine. Test at native screen density and viewing distance, including 720p, 1080p and 2× phone density.

ทดสอบที่ความกว้าง 360, 768 และ 1280 พิกเซล เปิด Aa × 2 และลองซูมเบราว์เซอร์แยกกัน ปุ่มต้องสูงขึ้นได้โดยไม่ตัดสระหรือซ่อนข้อความ ดูว่าเมื่อกด Tab ยังเห็นขอบโฟกัสและสถานะที่เลือกอยู่เสมอ

Body text uses Leelawadee UI, Noto Sans Thai, then system fallback. Titles and scores use local Mali, Chakra Petch and Lab Score. For the web or an engine that supports font files, check [Anuphan and its OFL](https://github.com/google/fonts/tree/main/ofl/anuphan), [Noto Sans Thai](https://github.com/google/fonts/tree/main/ofl/notosansthai) and the [Latin font sources](../RESEARCH.md). Preserve upstream notices when distributing font software. Check the actual release for reserved names and supported scripts.

Keep ordinary text above 4.5:1 and large text above 3:1. Use explicit selection marks as well as color, a visible high-contrast focus indicator, and 44 CSS px minimum action height in the lab. Design tokens are in [tokens.json](tokens.json). Its palettes are design choices. The first three colors represent base, accent and light text. Check contrast against the actual surface, including hover. The palette alone cannot certify the full screen.

## Slice guides

Rectangles below are source pixels [left, top, right, bottom), with the last two edges excluded. For CSS border-image-slice, use distances from the four edges in top, right, bottom, left order. The middle may stretch. Redraw a center motif separately if that would distort it.

| PNG | Dimensions | Center rectangle | CSS slices |
| --- | --- | --- | --- |
| [Cozy paper](../sprites/cozy-panel.png) | 521 × 387 | 124, 128, 397, 291 | 128 124 96 124 |
| [Rescue control](../sprites/scifi-primary.png) | 372 × 136 | 88, 48, 284, 88 | 48 88 48 88 |
| [Minimal control](../sprites/minimal-primary.png) | 752 × 193 | 96, 55, 656, 138 | 55 96 55 96 |

These are candidate centers measured on the current PNGs. Alpha tests check the inside of each center. They cannot establish that a seam looks natural. Test wide, narrow and multiline controls. Preserve at least the two scaled caps plus text padding. Use the 1536 px [paper](../sprites/cozy-wide.png), [neon](../sprites/scifi-wide.png) and [pixel](../sprites/pixel-wide.png) plates for a consistent single action. The menu uses brightness and offset for the wide plate. Other primary buttons switch among the atlas states. At enlarged text size the lab deliberately simplifies the trim.

```css
/* With the CSS file at repository root */
.paper {
  border: solid transparent;
  border-width: 48px 46px 36px;
  border-image: url("sprites/cozy-panel.png") 128 124 96 124 fill / 1 stretch;
  padding: .6em;
  color: #191d23;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
```

## Roblox adaptation

[Roblox asset guidance](https://create.roblox.com/docs/projects/assets#for-places) says custom font files cannot be imported. Select a supported FontFace and check its Thai coverage. Use a TextLabel, TextButton or TextBox. The following Luau example expects a parent ImageLabel named Panel with a permitted uploaded cozy panel image, a TextButton named Action, and a layout that grows with its contents.

```lua
local panel = script.Parent:WaitForChild("Panel")
panel.ScaleType = Enum.ScaleType.Slice
panel.SliceCenter = Rect.new(124, 128, 397, 291)
panel.SliceScale = 0.4
panel.AutomaticSize = Enum.AutomaticSize.Y
local action = panel:WaitForChild("Action")
action.Text = "น้ำขึ้นที่ท่าเรือ"
action.TextWrapped = true
action.TextScaled = false
action.TextSize = 20
action.AutomaticSize = Enum.AutomaticSize.Y
action.Size = UDim2.new(1, 0, 0, 48)
action.Selectable = true
```

Provide UIPadding for the panel edges and set the supported FontFace in Studio. Follow [9-slice](https://create.roblox.com/docs/ui/9-slice) and [preferred text size guidance](https://create.roblox.com/docs/production/publishing/accessibility). TextScaled prevents PreferredTextSize from scaling those labels. Verify wrapping, controller selection, contrast and PreferredTextSize on the target device. The snippet is an adaptation guide and has not been executed in Studio.
