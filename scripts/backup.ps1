param(
  [string]$ConfigPath = ".backup.env"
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
$retentionDays = if ($env:BACKUP_RETENTION_DAYS) { [int]$env:BACKUP_RETENTION_DAYS } else { 30 }
$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$runDir = Join-Path $backupRoot $timestamp
$filesDir = Join-Path $runDir "files"
$dbDir = Join-Path $runDir "db"

Ensure-Dir $backupRoot
Ensure-Dir $runDir
Ensure-Dir $filesDir
Ensure-Dir $dbDir

$includeRaw = if ($env:BACKUP_INCLUDE) { $env:BACKUP_INCLUDE } else { "app;src;assets;package.json;package-lock.json;app.config.ts;eas.json;README.md" }
$includes = $includeRaw -split ";" | ForEach-Object { $_.Trim() } | Where-Object { $_.Length -gt 0 }

foreach ($item in $includes) {
  $source = Join-Path $projectRoot $item
  if (-not (Test-Path $source)) {
    continue
  }

  $target = Join-Path $filesDir $item
  $targetParent = Split-Path -Parent $target
  Ensure-Dir $targetParent

  if ((Get-Item $source).PSIsContainer) {
    Copy-Item -Path $source -Destination $target -Recurse -Force
  } else {
    Copy-Item -Path $source -Destination $target -Force
  }
}

$filesArchive = Join-Path $runDir "files_$timestamp.zip"
Compress-Archive -Path (Join-Path $filesDir "*") -DestinationPath $filesArchive -CompressionLevel Optimal

$dbEngine = if ($env:BACKUP_DB_ENGINE) { $env:BACKUP_DB_ENGINE.ToLower() } else { "none" }
$dbDump = $null

if ($dbEngine -eq "postgres") {
  $dbDump = Join-Path $dbDir "postgres_$timestamp.dump"
  if (-not $env:BACKUP_PG_URL) {
    throw "BACKUP_PG_URL est requis pour BACKUP_DB_ENGINE=postgres."
  }
  & pg_dump --dbname $env:BACKUP_PG_URL --format custom --file $dbDump
}

if ($dbEngine -eq "mysql") {
  $dbDump = Join-Path $dbDir "mysql_$timestamp.sql"
  if (-not $env:BACKUP_MYSQL_HOST -or -not $env:BACKUP_MYSQL_USER -or -not $env:BACKUP_MYSQL_DB) {
    throw "BACKUP_MYSQL_HOST, BACKUP_MYSQL_USER et BACKUP_MYSQL_DB sont requis pour BACKUP_DB_ENGINE=mysql."
  }
  $mysqlArgs = @(
    "--host=$($env:BACKUP_MYSQL_HOST)"
    "--user=$($env:BACKUP_MYSQL_USER)"
    "$($env:BACKUP_MYSQL_DB)"
  )
  if ($env:BACKUP_MYSQL_PASSWORD) {
    $mysqlArgs = @("--password=$($env:BACKUP_MYSQL_PASSWORD)") + $mysqlArgs
  }
  & mysqldump @mysqlArgs > $dbDump
}

$metadata = @{
  createdAt = (Get-Date).ToString("o")
  projectRoot = $projectRoot
  includes = $includes
  filesArchive = $filesArchive
  dbEngine = $dbEngine
  dbDump = $dbDump
}
$metadata | ConvertTo-Json -Depth 5 | Set-Content -Path (Join-Path $runDir "metadata.json") -Encoding UTF8

if (Test-Path $filesDir) {
  Remove-Item -Path $filesDir -Recurse -Force
}

Get-ChildItem $backupRoot -Directory | Where-Object {
  $_.LastWriteTime -lt (Get-Date).AddDays(-$retentionDays)
} | Remove-Item -Recurse -Force

Write-Host "Backup termine avec succes: $runDir"
