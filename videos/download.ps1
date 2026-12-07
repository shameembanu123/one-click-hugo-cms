$dest = Join-Path $env:USERPROFILE "Downloads\new youtube channel videos"
$base = "https://raw.githubusercontent.com/shameembanu123/one-click-hugo-cms/ccr-1bbb710f-99ndvm/videos"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
$files = "short-01-en","short-01-es","short-01-fr","short-01-de","short-02-en","short-02-es","short-02-fr","short-02-de"
foreach ($f in $files) {
  Write-Host "Downloading $f.mp4 ..."
  curl.exe -L --fail -o "$dest\$f.mp4" "$base/$f.mp4"
}
Write-Host "Done. Files are in $dest"
