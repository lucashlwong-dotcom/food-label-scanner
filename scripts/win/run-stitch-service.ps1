# Start Label Stitch Service on :8084 (LAN). Idempotent.
# Manual: powershell -ExecutionPolicy Bypass -File run-stitch-service.ps1
# NOTE: ASCII-only comments (PS 5.1 breaks on UTF-8 CJK bytes).

$ErrorActionPreference = 'Stop'

$port = 8084
$venv = 'C:\Users\lucas\venvs\label-stitch'
$serviceDir = 'C:\Projects\Jarvis_Workspace\food-label-scanner\scripts\win'
$logDir = 'C:\Users\lucas\Scripts\stitch-logs'

# Already running? (idempotent)
$listening = netstat -ano | Select-String ":$port .*LISTENING"
if ($listening) {
    Write-Host "Stitch service already listening on :$port - nothing to do"
    exit 0
}

if (-not (Test-Path $logDir)) { New-Item -ItemType Directory -Path $logDir | Out-Null }

# Ensure venv + deps
if (-not (Test-Path "$venv\Scripts\python.exe")) {
    Write-Host "Creating venv at $venv"
    python -m venv $venv
}
& "$venv\Scripts\python.exe" -m pip install --quiet --disable-pip-version-check `
    fastapi uvicorn opencv-python-headless numpy python-multipart `
    easyocr

# Firewall (ignore failure when not admin; admin script covers it)
$ruleName = "LabelStitch-Port-$port"
$existing = Get-NetFirewallRule -DisplayName $ruleName -ErrorAction SilentlyContinue
if (-not $existing) {
    try {
        New-NetFirewallRule -DisplayName $ruleName -Direction Inbound -Protocol TCP `
            -LocalPort $port -Action Allow -Profile Any | Out-Null
        Write-Host "Firewall rule $ruleName created"
    } catch {
        Write-Host "WARN: could not create firewall rule (need admin): $_"
    }
}

$stdout = Join-Path $logDir 'stitch.out.log'
$stderr = Join-Path $logDir 'stitch.err.log'

Write-Host "Starting stitch service on :$port"
Start-Process -FilePath "$venv\Scripts\python.exe" `
    -ArgumentList @('-m', 'uvicorn', 'stitch_service:app', '--host', '0.0.0.0', '--port', "$port") `
    -WorkingDirectory $serviceDir `
    -WindowStyle Hidden `
    -RedirectStandardOutput $stdout `
    -RedirectStandardError $stderr

Start-Sleep -Seconds 5
$check = netstat -ano | Select-String ":$port .*LISTENING"
if ($check) {
    Write-Host "Stitch service UP: http://192.168.8.121:$port/health"
} else {
    Write-Host "WARN: service not listening yet - check $stderr"
}
