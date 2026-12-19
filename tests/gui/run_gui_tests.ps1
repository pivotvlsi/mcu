param(
  [string]$ChromeDriver = "C:\Users\rnish\vscode\Pasupathi\pivotvlsi\truth_table\chromedriver-win64\chromedriver.exe",
  [int]$HttpPort = 8080,
  [int]$SeleniumPort = 4444
)

$ErrorActionPreference = "Stop"
$RepoRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
Push-Location $RepoRoot

$http = Start-Process -FilePath "python" -ArgumentList "-m", "http.server", "$HttpPort" -PassThru -WindowStyle Hidden
$cd = Start-Process -FilePath $ChromeDriver -ArgumentList "--port=$SeleniumPort", "--url-base=/wd/hub" -PassThru -WindowStyle Hidden

try {
  $ready = $false
  for ($i = 0; $i -lt 20; $i++) {
    try {
      $null = Invoke-WebRequest -Uri "http://127.0.0.1:$SeleniumPort/wd/hub/status" -UseBasicParsing -TimeoutSec 1
      $ready = $true
      break
    } catch {
      Start-Sleep -Milliseconds 500
    }
  }
  if (-not $ready) { throw "ChromeDriver did not become ready on port $SeleniumPort" }

  $env:GUI_URL = "http://localhost:$HttpPort/scripts/gui/mcu_gui.html"
  $env:SELENIUM_PORT = "$SeleniumPort"
  $env:NO_PROXY = "127.0.0.1,localhost"
  $env:HTTP_PROXY = ""
  $env:HTTPS_PROXY = ""
  prove -v tests\gui\gui_verify.t
} finally {
  if ($cd -and !$cd.HasExited) { Stop-Process -Id $cd.Id -Force }
  if ($http -and !$http.HasExited) { Stop-Process -Id $http.Id -Force }
  Pop-Location
}
