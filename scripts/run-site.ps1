param([Parameter(Mandatory=$true)][string]$LaunchId)
$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath (Split-Path $PSScriptRoot -Parent)
$Host.UI.RawUI.WindowTitle = 'Ishema Website - ' + $LaunchId
Write-Host 'Ishema website is running. Keep this window open. Use Stop Editing when finished.'
& bun run dev
exit $LASTEXITCODE
