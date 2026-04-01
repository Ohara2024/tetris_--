$port = 8080
$repo = Split-Path -Parent $MyInvocation.MyCommand.Path
$url = "http://localhost:$port/tetris.html"

$existing = Get-CimInstance Win32_Process | Where-Object {
  $_.Name -match '^python(\.exe)?$' -and
  $_.CommandLine -match 'http\.server 8080' -and
  $_.CommandLine -match [regex]::Escape($repo)
}

if (-not $existing) {
  Start-Process python -ArgumentList '-m', 'http.server', $port -WorkingDirectory $repo -WindowStyle Hidden
  Start-Sleep -Seconds 2
}

Start-Process $url
