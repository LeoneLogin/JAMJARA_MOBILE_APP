param(
  [string]$ConfigPath = ".backup.env",
  [string]$BackupPath = "",
  [string]$RestoreDir = ""
)

$ErrorActionPreference = "Stop"

function Load-DotEnv {
  param([string]$Path)
  if (-not (Test-Path $Path)) {
    return
  }

  Get-Content $Path | ForEach-Object {
    $line = $_.Trim()
    if ($line.Length -eq 0 -or $line.StartsWith("#")) {
      return
    }
    $parts = $line -split "=", 2
    if ($parts.Length -ne 2) {
      return
    }
    $key = $parts[0].Trim()
    $value = $parts[1].Trim().Trim('"').Trim("'")
    [Environment]::SetEnvironmentVariable($key, $value, "Process")
  }
}

function Ensure-Dir {
  param([string]$Path)
  if (-not (Test-Path $Path)) {
    New-Item -ItemType Directory -Path $Path | Out-Null
  }
}

Load-DotEnv -Path $ConfigPath

$projectRoot = (Resolve-Path "$PSScriptRoot\..").Path
$backupRoot = if ($env:BACKUP_ROOT) { $env:BACKUP_ROOT } else { Join-Path $projectRoot "backups" }

if (-not $BackupPath) {
  $latest = Get-ChildItem $backupRoot -Directory | Sort-Object LastWriteTime -Descending | Select-Object -First 1
  if (-not $latest) {
    throw "Aucune sauvegarde trouvee dans $backupRoot."
  }
  $BackupPath = $latest.FullName
}

if (-not (Test-Path $BackupPath)) {
  throw "Dossier de sauvegarde introuvable: $BackupPath"
}

$metadataFile = Join-Path $BackupPath "metadata.json"
if (-not (Test-Path $metadataFile)) {
  throw "metadata.json introuvable dans $BackupPath"
}
$metadata = Get-Content $metadataFile -Raw | ConvertFrom-Json

if (-not $RestoreDir) {
  $timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
  $RestoreDir = Join-Path $projectRoot "restore-output\$timestamp"
}
Ensure-Dir $RestoreDir

if (-not (Test-Path $metadata.filesArchive)) {
  throw "Archive de fichiers introuvable: $($metadata.filesArchive)"
}
Expand-Archive -Path $metadata.filesArchive -DestinationPath $RestoreDir -Force

$dbEngine = $metadata.dbEngine
$dbDump = $metadata.dbDump

if ($dbEngine -eq "postgres" -and $dbDump -and (Test-Path $dbDump)) {
  if (-not $env:BACKUP_PG_URL) {
    throw "BACKUP_PG_URL est requis pour restaurer PostgreSQL."
  }
  & pg_restore --clean --if-exists --no-owner --dbname $env:BACKUP_PG_URL $dbDump
}

if ($dbEngine -eq "mysql" -and $dbDump -and (Test-Path $dbDump)) {
  if (-not $env:BACKUP_MYSQL_HOST -or -not $env:BACKUP_MYSQL_USER -or -not $env:BACKUP_MYSQL_DB) {
    throw "BACKUP_MYSQL_HOST, BACKUP_MYSQL_USER et BACKUP_MYSQL_DB sont requis pour restaurer MySQL."
  }
  $mysqlArgs = @(
    "--host=$($env:BACKUP_MYSQL_HOST)"
    "--user=$($env:BACKUP_MYSQL_USER)"
    "$($env:BACKUP_MYSQL_DB)"
  )
  if ($env:BACKUP_MYSQL_PASSWORD) {
    $mysqlArgs = @("--password=$($env:BACKUP_MYSQL_PASSWORD)") + $mysqlArgs
  }
  Get-Content -Path $dbDump -Raw | & mysql @mysqlArgs
}

Write-Host "Restauration terminee."
Write-Host "Fichiers restaures dans: $RestoreDir"
