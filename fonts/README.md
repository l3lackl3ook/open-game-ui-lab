# Game UI type · ฟอนต์สำหรับเกม

Three installable TrueType faces with Thai and English in the same file. The web demo loads them from this directory. No installation is required to preview them.

| Font and license | Try it with | Origin |
| --- | --- | --- |
| [Lab Score Bold](labscore/LabScore-Bold.ttf) · [OFL](labscore/OFL.txt) | คะแนน ๐๑๒๓๔๕ · SCORE 012345 | An Open Game UI Lab derivative of Chakra Petch Bold. Ten new Western digit outlines, including a slashed zero. The original Thai numerals are centered on a common advance. |
| [Chakra Petch Bold](chakrapetch/ChakraPetch-Bold.ttf) · [OFL](chakrapetch/OFL.txt) | พลังงาน 75% · RESCUE | Unmodified [Chakra Petch Project Authors](https://github.com/google/fonts/tree/d50d12f162efc7bde4ce60f64b03949c56c9f317/ofl/chakrapetch) file. |
| [Mali Bold](mali/Mali-Bold.ttf) · [OFL](mali/OFL.txt) | เริ่มเดินทาง · Begin | Unmodified [Mali Project Authors](https://github.com/google/fonts/tree/d50d12f162efc7bde4ce60f64b03949c56c9f317/ofl/mali) file. |

Lab Score ใช้ตัวอักษรไทยและอังกฤษจาก Chakra Petch วาดเลข 0–9 ใหม่และจัดความกว้างคงที่ภายในชุดเลขแต่ละระบบ เมื่อคะแนนเปลี่ยนจาก 11 เป็น 88 หรือ ๑๑ เป็น ๘๘ ข้อความด้านข้างจะไม่เลื่อน หากสลับระบบตัวเลขไทยและสากล ให้เผื่อพื้นที่สำหรับเลขไทยซึ่งกว้างกว่า

## Web

```html
<link rel="stylesheet" href="fonts/fonts.css">
<output class="score" lang="th">คะแนน ๐๐๘๕ · SCORE 0085</output>
```

```css
.score {
  font: 700 1.5rem/1.65 "Lab Score", "Chakra Petch", sans-serif;
  font-kerning: none;
  letter-spacing: normal;
}
```

At 1 em each Western digit advances by 0.64 em, each Thai digit by 0.88 em. Reserve space for the wider numeral set and any thousands separators. For compact controls, test **น้ำขึ้นที่ท่าเรือ**, **พื้นที่**, **กู้คืน**, **Il1**, **O0** and **ภารกิจ 3/10 · Save & Exit** at actual device size. These are bold display faces. Keep a comfortable system face available for longer dialogue. In Roblox use a supported FontFace. Roblox [does not import TTF files](https://create.roblox.com/docs/projects/assets#for-places).

## Reproduce and redistribute

Run `node tests/fonts.cjs` from the project root for file hashes, TrueType table checksums, naming, coverage, Thai/Latin shaping declarations, and a byte-for-byte rebuild in memory. It checks 95 printable ASCII and 87 assigned Thai code points per face. On Windows, `./tests/score.ps1` also measures 200 numeral pairs in WPF. These checks leave visual review of mark placement and fallback behavior to the target engine.

[Source records](provenance.json) pin upstream versions and SHA-256 values. To regenerate only Lab Score, run `node fonts/labscore/build.cjs`. The [generator](labscore/build.cjs) uses built-in Node modules and the project test reader. It keeps the base letter outlines, mark positioning and substitutions, adjusts numerical spacing and changes family identification.

The TTFs and the Lab Score font generator are under [SIL OFL 1.1](https://openfontlicense.org/open-font-license-official-text/). Keep the matching OFL.txt and copyright notice with each font you redistribute. The fonts may be bundled in commercial games. Do not sell them by themselves. Modified font files must remain under OFL, honor any reserved names, and avoid implying endorsement.

แจกฟอนต์ต่อพร้อมไฟล์ OFL.txt ในโฟลเดอร์เดียวกัน ใช้ในเกมเชิงพาณิชย์ได้ ห้ามขายเฉพาะตัวฟอนต์ และต้องรักษาสัญญาอนุญาต OFL เมื่อดัดแปลงฟอนต์
