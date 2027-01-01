# Windows only. Measures glyph runs without opening a window.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName PresentationCore
$family = [System.Windows.Media.FontFamily]::new('Leelawadee UI')
$weights = @([System.Windows.FontWeights]::Normal, [System.Windows.FontWeights]::Bold)
$cases = 0
$worst = 0.0
$wrapped = 0
$strings = @(
  'ตั้งค่าเสียง', 'น้ำขึ้นที่ท่าเรือ', 'จุดพักอยู่ใกล้สะพานด้านตะวันออก',
  '๐๑๒๓๔๕๖๗๘๙ · 0123456789', 'ภารกิจ 3/10 · Save & Exit',
  'พื้นที่ · กู้คืนพลัง 25 หน่วย', 'Il1 O0 · Save & Exit'
)
foreach ($weight in $weights) {
  $face = [System.Windows.Media.Typeface]::new($family, [System.Windows.FontStyles]::Normal,
    $weight, [System.Windows.FontStretches]::Normal)
  $glyphs = $null
  if (!$face.TryGetGlyphTypeface([ref]$glyphs)) { throw 'Leelawadee UI is unavailable' }
  foreach ($viewport in @(360,768,1280)) {
    # Conservative fixture widths, in device-independent pixels.
    $available = switch ($viewport) {360 {294} 768 {650} 1280 {550}}
    foreach ($size in @(16,32)) {
      foreach ($text in $strings) {
        foreach ($char in $text.ToCharArray()) {
          if (!$glyphs.CharacterToGlyphMap.ContainsKey([int]$char)) { throw "Missing glyph $char" }
        }
        $line = [System.Windows.Media.FormattedText]::new($text, [cultureinfo]::GetCultureInfo('th-TH'),
          [System.Windows.FlowDirection]::LeftToRight, $face, $size, [System.Windows.Media.Brushes]::Black, 1.0)
        $line.Trimming = [System.Windows.TextTrimming]::None
        $worst = [math]::Max($worst, $line.Extent/$size)
        if ($line.Extent -gt $size * 1.65) { throw "Ink height too large at $size for $text" }
        $single = $line.Height
        $line.MaxTextWidth = $available
        if ($line.Width -gt $available+0.5) { throw "Exceeded $available at $size for $text" }
        if ($line.Height -gt $single + 0.5) { $wrapped++ }
        $cases++
      }
    }
  }
}
Write-Output "PASS $cases WPF measurements. Wrapped $wrapped. Maximum single-line ink height $([math]::Round($worst,3)) em."
