$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
Set-Location -LiteralPath $root
function Approve($message) { (Read-Host "$message [y/N]") -match '^(y|yes)$' }
function Refresh-Path {
    $env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User') + ';' + "$env:USERPROFILE\.bun\bin"
}
function Version($name) {
    if (Get-Command $name -ErrorAction SilentlyContinue) {
        $value = & $name --version
        if ($LASTEXITCODE -eq 0 -and "$value" -match '(\d+)\.(\d+)\.(\d+)') { return [version]$Matches[0] }
    }
    return $null
}
try {
    Write-Host 'Welcome to Ishema Feminist Collective'
    Write-Host "`n1. Edit the website`n2. View the website`n3. Exit"
    $choice = Read-Host 'What would you like to do?'
    if ($choice -eq '3') { exit 0 }
    if ($choice -notin @('1','2')) { throw 'Choose 1, 2 or 3. Nothing was started.' }
    Refresh-Path
    $nodeVersion = Version 'node'
    if (!$nodeVersion -or $nodeVersion.Major -lt 22) {
        if (!(Approve 'Node.js 22+ is missing. Download and install the official Node.js 22 Windows installer?')) { Write-Host 'Cancelled. Your files are unchanged.'; exit 0 }
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        $arch = if ($env:PROCESSOR_ARCHITECTURE -eq 'ARM64') { 'arm64' } else { 'x64' }
        $checksums = (Invoke-WebRequest -UseBasicParsing 'https://nodejs.org/dist/latest-v22.x/SHASUMS256.txt').Content
        $line = ($checksums -split "`n" | Where-Object { $_ -match "node-v22\.\d+\.\d+-$arch\.msi$" } | Select-Object -First 1)
        if (!$line) { throw 'The official Node installer could not be located. Install Node.js 22+ from nodejs.org/en/download.' }
        $fields = $line.Trim() -split '\s+'
        $installer = Join-Path ([IO.Path]::GetTempPath()) $fields[1]
        Invoke-WebRequest -UseBasicParsing "https://nodejs.org/dist/latest-v22.x/$($fields[1])" -OutFile $installer
        if ((Get-FileHash -Algorithm SHA256 $installer).Hash.ToLower() -ne $fields[0].ToLower()) { throw 'Installer checksum failed. Installation was stopped.' }
        if ((Get-AuthenticodeSignature $installer).Status -ne 'Valid') { throw 'Installer signature failed. Installation was stopped.' }
        $install = Start-Process msiexec.exe -ArgumentList @('/i', ('"' + $installer + '"'), '/passive', '/norestart') -Wait -PassThru
        if ($install.ExitCode -notin @(0,3010)) { throw 'Node installation was cancelled or failed. Your website data is unchanged.' }
        Refresh-Path
        $nodeVersion = Version 'node'
        if (!$nodeVersion -or $nodeVersion.Major -lt 22) { throw 'Restart Windows if requested, then open Edit the Website again.' }
    }
    $bunVersion = Version 'bun'
    if (!$bunVersion -or $bunVersion.Major -ne 1) {
        if (!(Approve 'Bun 1.x is missing. Run the official installer from bun.sh/install.ps1?')) { Write-Host 'Cancelled. Your website files are unchanged.'; exit 0 }
        Invoke-RestMethod 'https://bun.sh/install.ps1' | Invoke-Expression
        Refresh-Path
        $bunVersion = Version 'bun'
        if (!$bunVersion -or $bunVersion.Major -ne 1) { throw 'Bun 1.x could not be detected. See bun.com/docs/installation, then reopen this launcher.' }
    }
    if (!(Test-Path 'node_modules\vite\package.json') -or !(Test-Path 'node_modules\zod\package.json') -or !(Test-Path 'node_modules\@tanstack\react-start\package.json')) {
        if (!(Approve 'Website packages are missing. Install the locked dependencies using bun install --frozen-lockfile?')) { Write-Host 'Cancelled. Your website data is unchanged.'; exit 0 }
        & bun install --frozen-lockfile
        if ($LASTEXITCODE -ne 0) { throw 'Package installation failed. Check your internet connection and try again. Your data is safe.' }
    }
    # Owner-only setup is offered only when no account exists. Passwords stay in the existing setup interface.
    & node --input-type=module -e "import {createStore} from './scripts/local-store.mjs'; process.exit(createStore(process.cwd(),process.env.LOCAL_DATA_DIR).private().account?0:2)"
    $accountStatus = $LASTEXITCODE
    if ($accountStatus -notin @(0,2)) { throw 'The local data could not be read. Do not delete it; check access permissions.' }
    if ($choice -eq '1' -and $accountStatus -eq 2) {
        if (Approve 'No staff account is configured. Open the existing local account setup?') {
            & bun run staff:setup
            if ($LASTEXITCODE -ne 0) { throw 'Staff setup failed. Existing content has been preserved.' }
        }
    }
    $runtime = Join-Path $root 'data\launcher'
    New-Item -ItemType Directory -Force -Path $runtime | Out-Null
    $stateFile = Join-Path $runtime 'state.json'
    if (Test-Path $stateFile) {
        $state = Get-Content -Raw $stateFile | ConvertFrom-Json
        $existing = Get-CimInstance Win32_Process -Filter "ProcessId=$($state.pid)" -ErrorAction SilentlyContinue
        if ($existing -and $existing.CreationDate.ToUniversalTime().ToString('o') -eq $state.created -and $existing.CommandLine.Contains($state.launchId)) {
            Write-Host 'This website is already running. Use Stop Editing before starting another copy.'
            Start-Process "http://127.0.0.1:$($state.webPort)/$(if ($choice -eq '1') {'auth'})"
            exit 0
        }
        Remove-Item -LiteralPath $stateFile
    }
    $webPort = if ($env:LOCAL_WEB_PORT) { [int]$env:LOCAL_WEB_PORT } else { 8080 }
    $apiPort = if ($env:LOCAL_API_PORT) { [int]$env:LOCAL_API_PORT } else { 8787 }
    foreach ($port in @($webPort,$apiPort)) {
        if (Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue) { throw "Port $port is already in use. Nothing was stopped. Close this website's previous launcher or choose another LOCAL_WEB_PORT/LOCAL_API_PORT." }
    }
    $launchId = [guid]::NewGuid().ToString()
    $env:LOCAL_WEB_PORT = "$webPort"
    $env:LOCAL_STOP_FILE = Join-Path $runtime "$launchId.stop"
    $runner = Join-Path $PSScriptRoot 'run-site.ps1'
    $process = Start-Process powershell.exe -WorkingDirectory $root -ArgumentList @('-NoProfile','-ExecutionPolicy','Bypass','-File',('"'+$runner+'"'),'-LaunchId',$launchId) -PassThru
    $tracked = Get-CimInstance Win32_Process -Filter "ProcessId=$($process.Id)"
    @{pid=$process.Id;created=$tracked.CreationDate.ToUniversalTime().ToString('o');launchId=$launchId;root=$root;webPort=$webPort;stopFile=$env:LOCAL_STOP_FILE} | ConvertTo-Json | Set-Content -Encoding UTF8 $stateFile
    $ready = $false
    for ($i=0; $i -lt 90; $i++) {
        if ($process.HasExited) { throw 'Startup failed. Read the website window for details, then reopen the launcher.' }
        try {
            $reply = Invoke-WebRequest -UseBasicParsing "http://127.0.0.1:$webPort/api/local/session" -TimeoutSec 2
            if ($reply.StatusCode -eq 200 -and $reply.Headers['Content-Type'] -match 'application/json') { $ready=$true; break }
        } catch { }
        Start-Sleep -Milliseconds 500
    }
    if (!$ready) { throw 'Startup is taking too long. Check the server window. Use Stop Editing to stop only this website.' }
    Start-Process "http://127.0.0.1:$webPort/$(if ($choice -eq '1') {'auth'})"
    Write-Host 'Website opened. Save your changes, publish when ready, and double-click Stop Editing when finished.'
} catch { Write-Host $_.Exception.Message -ForegroundColor Red; exit 1 }
