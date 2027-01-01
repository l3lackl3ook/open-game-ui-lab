# Windows only. WPF reads the bundled TTF directly. No installation or windows.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName PresentationCore
$path = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '../fonts/labscore')).Path
$family = [System.Windows.Media.FontFamily]::new([uri]::new($path + '\'), './#Lab Score')
$face = [System.Windows.Media.Typeface]::new($family, [System.Windows.FontStyles]::Normal,
    [System.Windows.FontWeights]::Bold, [System.Windows.FontStretches]::Normal)
$glyphs = $null
if (!$face.TryGetGlyphTypeface([ref]$glyphs) -or !($glyphs.FamilyNames.Values -contains 'Lab Score')) {
    throw 'Local Lab Score typeface unavailable'
}
$count = 0
foreach ($start in @(48, 0x0e50)) {
    $expected = if ($start -eq 48) {128} else {176}
    foreach ($a in 0..9) {
        foreach ($b in 0..9) {
            $text = [string][char]($start+$a) + [char]($start+$b)
            $line = [System.Windows.Media.FormattedText]::new($text, [cultureinfo]::GetCultureInfo('th-TH'),
                [System.Windows.FlowDirection]::LeftToRight, $face, 100, [System.Windows.Media.Brushes]::Black, 1.0)
            if ([math]::Abs($line.Width-$expected) -gt 0.01) {throw "Unstable score width for $text"}
            $count++
        }
    }
}
Write-Output "PASS $count WPF numeral pairs at 100 DIP"
