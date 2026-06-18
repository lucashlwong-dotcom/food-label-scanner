# Food Label Scanner - Ollama LAN auto-start (runs at logon)
# Ensures port proxy + firewall + Ollama API for iPhone on LAN (192.168.8.121:11435)

$LogFile = 'C:\Users\lucas\Scripts\ollama-startup.log'
function Write-Log($msg) {
  $ts = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
  Add-Content -Path $LogFile -Value "[$ts] $msg"
}

Write-Log '=== Ollama LAN startup script started ==='

# Port proxy: LAN 11435 -> localhost 11434 (Ollama default)
$proxy = netsh interface portproxy show all 2>$null | Select-String '11435'
if (-not $proxy) {
  netsh interface portproxy add v4tov4 listenport=11435 listenaddress=0.0.0.0 connectport=11434 connectaddress=127.0.0.1 | Out-Null
  Write-Log 'Added port proxy 0.0.0.0:11435 -> 127.0.0.1:11434'
} else {
  Write-Log 'Port proxy already configured'
}

# Firewall inbound rule
$null = netsh advfirewall firewall show rule name="Ollama API LAN" 2>$null
if ($LASTEXITCODE -ne 0) {
  netsh advfirewall firewall add rule name="Ollama API LAN" dir=in action=allow protocol=TCP localport=11435 | Out-Null
  Write-Log 'Added firewall rule for port 11435'
} else {
  Write-Log 'Firewall rule already exists'
}

# Start Ollama tray app if not running (Startup shortcut may have already launched it)
Start-Sleep -Seconds 10
$proc = Get-Process -Name 'ollama' -ErrorAction SilentlyContinue
if (-not $proc) {
  $ollamaApp = Join-Path $env:LOCALAPPDATA 'Programs\Ollama\Ollama.exe'
  if (Test-Path $ollamaApp) {
    Start-Process $ollamaApp -WindowStyle Hidden
    Write-Log 'Started Ollama app'
    Start-Sleep -Seconds 8
  } else {
    Start-Process 'ollama' -ArgumentList 'serve' -WindowStyle Hidden
    Write-Log 'Started ollama serve'
    Start-Sleep -Seconds 5
  }
} else {
  Write-Log 'Ollama already running'
}

# Verify API
try {
  $r = Invoke-RestMethod -Uri 'http://127.0.0.1:11434/api/tags' -TimeoutSec 15
  $models = ($r.models | ForEach-Object { $_.name }) -join ', '
  Write-Log "API OK. Models: $models"
} catch {
  Write-Log "API check failed: $($_.Exception.Message)"
}

Write-Log '=== Done ==='
