param(
    [switch]$NoStartup,
    [switch]$WatchThemes,
    [switch]$Repair
)

$ErrorActionPreference = 'Stop'

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$RepoRoot = Split-Path -Parent $ScriptDir
$CliExe = Join-Path $RepoRoot 'target\release\aura-theme.exe'
$DaemonExe = Join-Path $RepoRoot 'target\release\aura-theme-daemon.exe'

if (-not (Test-Path $CliExe) -or -not (Test-Path $DaemonExe)) {
    $CargoCmd = Get-Command cargo -ErrorAction SilentlyContinue
    if (-not $CargoCmd) {
        Write-Error "Binaires Release manquants et 'cargo' introuvable. Installez Rust ou compilez d'abord."
    }
    Write-Host "[Aura Studio] Compilation des binaires Rust Release..."
    Push-Location $RepoRoot
    try {
        & $CargoCmd.Source build --release
        if ($LASTEXITCODE -ne 0) {
            Write-Error "cargo build --release a echoue (code $LASTEXITCODE)."
        }
    } finally {
        Pop-Location
    }
}

$Cmd = if ($Repair) { 'repair' } else { 'install' }
$ArgsList = @('--root', $RepoRoot, $Cmd)
if (-not $Repair) {
    if ($NoStartup) { $ArgsList += '--no-startup' }
    if ($WatchThemes) { $ArgsList += '--watch-themes' }
}

& $CliExe @ArgsList
exit $LASTEXITCODE
