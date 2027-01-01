# Prompt cookbook · สั่งภาพให้ต่อเป็น UI ได้

Start with [the live lab](../index.html). Pick a theme, choose a source, then expand the prompt. The copy button uses the original submitted text. If clipboard permission is blocked, the text is selected for manual copy. See [all 18 source records](../cookbook.json) for dimensions, constraints, file hashes, and limitations. The JSON's suggested checks and negatives are guidance for future iterations. They were not separately sent to the image model.

## From brief to working menu · ตัวอย่างเรือส่งโคม

1. **Decision.** The player needs to start a journey. On desktop the brightest painted object is the boat at right. Put the first action in quiet water on the left. On narrow phones show the boat above the controls.
2. **Scene.** Use [the 1536 × 1024 scene](../art/cozy-background.png). Keep the label outside the bitmap. Inspect the left 43% at thumbnail size before accepting a replacement.
3. **Controls.** Use [the large blank button](../sprites/cozy-wide.png) or the individual [normal](../sprites/cozy-primary.png), [hover](../sprites/cozy-hover.png), [pressed](../sprites/cozy-pressed.png) and [disabled](../sprites/cozy-disabled.png) states. They are separate designs. Keep one hit rectangle and center the art so that changing state cannot move the pointer target. For a variable-height surface start with [the panel](../sprites/cozy-panel.png) and the [inset guide](implementation.md).
4. **Interaction.** In the menu select เริ่มเกม / Start game, advance or skip the story, simulate a load failure, retry, then select an item. Test the same journey with Tab, Shift+Tab, Enter and Space. Confirm the locked action cannot be activated.
5. **Handoff.** Copy the file, its [source record](../cookbook.json), the [crop entry](../sprites-manifest.json) if applicable, and [attribution](../ASSETS-LICENSE.md). Check the SHA-256 before publishing a build.

ภาษาไทย · สั่งฉากกับปุ่มคนละรอบ เว้นพื้นที่ว่างตามตำแหน่งข้อความจริง ใส่ชื่อเกมและป้ายปุ่มด้วยภาษาเป้าหมาย เปลี่ยนขนาดข้อความแล้วสังเกตวรรณยุกต์ในคำว่า “พื้นที่” ถ้าขอบลายเบียดตัวอักษร ให้ขยายพื้นที่หรือเปลี่ยนเป็นพื้นทึบ

## A reusable brief

```json
{
  "purpose": "A one-action rescue HUD for a handheld display",
  "art_direction": "brushed ivory, ink navy, ice cyan, amber key light",
  "composition": {"aspect": "3:2", "focus": "right", "quiet_area": "upper left 38%"},
  "asset": {"kind": "background", "transparent": false},
  "live_layers": ["distance", "oxygen", "target lock", "pause"],
  "negative": ["text", "numbers", "logos", "painted meters", "device frames"],
  "references": [],
  "accept_if": ["clear silhouette at 320 px", "no simulated status", "space for two lines"]
}
```

Translate this proposed brief into one plain-language instruction. A generator may not accept a separate negative field. Put exclusions in the actual prompt. Change one variable per run and log the result. Never promise deterministic pixels from a repeated prompt.

| Style | Intent | Avoid | Acceptance check |
| --- | --- | --- | --- |
| Thai storybook | Gouache river at dusk, cat and lamp on right | Lettering in foliage | A live two-line title fits at left |
| Sci-fi rescue | Target silhouette against orbital sunrise | Dynamic values painted into glass | The distance remains legible over glare |
| Pixel RPG | Walnut slots and discrete inventory icons | Fusing icons and slots | Selection moves independently of art |
| Gothic | Moth on an open grimoire, candlelit silver | Simulated script | Names sit outside the illustration |
| Pastel arcade | Mascot and trophy above the results | Confetti behind the score | The face survives portrait crop |
| Minimal puzzle | Lime path in a ceramic tile board | Treating a painted path as game logic | A loading label remains visible without the art |

## Inspect actual output

| Accepted use | Rejected use | Fix |
| --- | --- | --- |
| [Cockpit](../art/scifi-background.png) as a pitch image | Reading its cyan meter as current oxygen | Hide or replace the painted cockpit for production. Bind live values to state. |
| [Cabinet](../art/pixel-background.png) as an inventory concept | Using the fixed gold outline to show an arbitrary selection | Use the separate [slot](../sprites/pixel-slot.png) and [sprout](../sprites/pixel-sprout.png) in a real button grid. |
| [Large controls](../art/wide-buttons.png) as three independent assets | Expecting the requested 5:1 ratio in all rows | The measured exports are 1536 × 369, 1536 × 314 and 1536 × 341. Reserve end caps independently. |
| [Storyboard](../art/lantern-courier-storyboard.png) as a sequence | Assuming mathematically identical frames | Use the recorded crop rectangles and place the caption in a separate live block. |

**Tiny QA loop.** Check silhouettes and stray marks at 25% and 100%. Check alpha edges against light and dark surfaces. Confirm no unintended text, brands or familiar characters. Try the shortest and longest labels at 100% and 200%. Verify error and locked states using only a keyboard. Reject any candidate with unclear rights.

## Reuse with Claude or Codex

> Read cookbook.json, sprites-manifest.json and docs/tokens.json locally. Pick a reviewed file by purpose, confirm its hash and license, then implement live Thai and English labels on an opaque surface. Use native buttons with visible focus. Preserve the subject when the text wraps. Show a loading, error and retry path. Return the exact relative paths and credit line. If art is missing, use plain styled controls. Do not call a generation API, send files anywhere or import fonts automatically.

For an optional reference pass, only use images you own and can submit. Record creator permission, intended use and which composition detail to keep. Do not transfer a private reference into a public manifest. The scene and component generations used no reference uploads. The two promotional posters used only project assets. For a repeatable build, pin the reviewed Git revision, verify hashes and reuse the files. A model ID and seed were not reported by these hosted runs.
