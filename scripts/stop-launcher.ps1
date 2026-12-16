$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$stateFile = Join-Path $root 'data\launcher\state.json'
try {
    if (!(Test-Path $stateFile)) { Write-Host 'No website started by this launcher is running.'; exit 0 }
    $state = Get-Content -Raw $stateFile | ConvertFrom-Json
    $process = Get-CimInstance Win32_Process -Filter "ProcessId=$($state.pid)" -ErrorAction SilentlyContinue
    if (!$process) { Remove-Item -LiteralPath $stateFile; Write-Host 'The website has already stopped. Saved data is unchanged.'; exit 0 }
    if ($state.root -ne $root -or $process.CreationDate.ToUniversalTime().ToString('o') -ne $state.created -or !$process.CommandLine.Contains($state.launchId) -or !$process.CommandLine.Contains('run-site.ps1')) { throw 'The saved process no longer belongs to this website. No process was stopped.' }
    $expectedStop = Join-Path $root "data\launcher\$($state.launchId).stop"
    if ($state.stopFile -ne $expectedStop) { throw 'Invalid stop marker. No process was stopped.' }
    # Request shutdown first; the Node runner closes the HTTP service and stops Vite.
    Set-Content -LiteralPath $expectedStop -Value 'stop'
    $stopped = $false
    for ($i=0; $i -lt 30; $i++) {
        $current = Get-CimInstance Win32_Process -Filter "ProcessId=$($state.pid)" -ErrorAction SilentlyContinue
        if (!$current) { $stopped=$true; break }
        Start-Sleep -Milliseconds 500
    }
    if (!$stopped) {
        $current = Get-CimInstance Win32_Process -Filter "ProcessId=$($state.pid)"
        if ($current.CreationDate.ToUniversalTime().ToString('o') -ne $state.created -or !$current.CommandLine.Contains($state.launchId)) { throw 'Process ownership changed. No process was stopped.' }
        # Only the verified launcher tree, never every Node or Bun process.
        & taskkill.exe /PID $state.pid /T /F
        if ($LASTEXITCODE -ne 0) { throw 'This website could not be stopped. Check its server window. Unrelated applications were not touched.' }
    }
    Remove-Item -LiteralPath $stateFile
    Remove-Item -LiteralPath $expectedStop -ErrorAction SilentlyContinue
    Write-Host 'The Ishema website and local backend have stopped. All saved content and private data are preserved.'
} catch { Write-Host $_.Exception.Message -ForegroundColor Red; exit 1 }
