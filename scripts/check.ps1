$ErrorActionPreference = "Stop"
Set-Location "$PSScriptRoot/.."
$images = Get-ChildItem assets,generated -Filter *.svg
foreach ($file in $images) {
    $xml = [xml](Get-Content -Raw -LiteralPath $file.FullName)
    if ($xml.DocumentElement.LocalName -ne 'svg') {throw $file.Name}
}
$body = Get-Content README.md -Raw
foreach ($tag in 'a','picture','h3','p','strong','sub') {
    if ([regex]::Matches($body,"<$tag\b").Count -ne [regex]::Matches($body,"</$tag>").Count) {throw $tag}
}
foreach ($match in [regex]::Matches($body,'(?:src|srcset)="([^"]+)"')) {
    if (!(Test-Path -LiteralPath $match.Groups[1].Value -PathType Leaf)) {throw $match.Value}
}
Write-Output "Checked README and $($images.Count) SVG files."

