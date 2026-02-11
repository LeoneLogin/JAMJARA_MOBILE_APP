param(
  [string]$TaskName = "JamJaraDailyBackup",
  [string]$StartTime = "02:30",
  [string]$ConfigPath = ".backup.env"
)

$ErrorActionPreference = "Stop"

$projectRoot = (Resolve-Path "$PSScriptRoot\..").Path
$scriptPath = Join-Path $projectRoot "scripts\backup.ps1"

if (-not (Test-Path $scriptPath)) {
  throw "Script backup introuvable: $scriptPath"
}

$taskCommand = "powershell.exe -NoProfile -ExecutionPolicy Bypass -File `"$scriptPath`" -ConfigPath `"$ConfigPath`""

schtasks /Create `
  /TN $TaskName `
  /SC DAILY `
  /ST $StartTime `
  /TR $taskCommand `
  /F | Out-Null

Write-Host "Tache planifiee creee: $TaskName a $StartTime"
