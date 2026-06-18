# Register Jarvis-LabelStitch scheduled task (AtStartup + S4U, hidden).
# Run: powershell -ExecutionPolicy Bypass -File register-stitch-task.ps1
# NOTE: ASCII-only comments (PS 5.1 breaks on UTF-8 CJK bytes).

$ErrorActionPreference = 'Stop'

$taskName = 'Jarvis-LabelStitch'
$scriptPath = Join-Path $PSScriptRoot 'run-stitch-service.ps1'
$delay = 180

if (-not (Test-Path $scriptPath)) {
    Write-Error ("Missing: " + $scriptPath)
}

Write-Host ("`n=== Registering " + $taskName + " ===") -ForegroundColor Cyan

$existing = Get-ScheduledTask -TaskName $taskName -ErrorAction SilentlyContinue
if ($existing) {
    Unregister-ScheduledTask -TaskName $taskName -Confirm:$false
    Write-Host '  Removed existing task' -ForegroundColor Yellow
}

$action = New-ScheduledTaskAction -Execute 'powershell.exe' `
    -Argument ("-ExecutionPolicy Bypass -NoProfile -WindowStyle Hidden -File `"" + $scriptPath + "`"")

$trigger = New-ScheduledTaskTrigger -AtStartup -RandomDelay (New-TimeSpan -Seconds $delay)

$settings = New-ScheduledTaskSettingsSet `
    -AllowStartIfOnBatteries `
    -DontStopIfGoingOnBatteries `
    -StartWhenAvailable `
    -RestartCount 3 `
    -RestartInterval (New-TimeSpan -Minutes 2) `
    -ExecutionTimeLimit (New-TimeSpan -Days 365) `
    -MultipleInstances IgnoreNew

$principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType S4U -RunLevel Highest

Register-ScheduledTask -TaskName $taskName -Action $action -Trigger $trigger `
    -Settings $settings -Principal $principal | Out-Null

Write-Host ("  Task '" + $taskName + "' registered (AtStartup + " + $delay + "s, S4U hidden)") -ForegroundColor Green
Write-Host ("  Script: " + $scriptPath)
Write-Host "`nTest:  Start-ScheduledTask -TaskName 'Jarvis-LabelStitch'"
Write-Host "Logs:  C:\Users\lucas\Scripts\stitch-logs\"
