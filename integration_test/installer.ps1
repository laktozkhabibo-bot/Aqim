# Installs the app with tool/installer.nsi, runs it, and removes it again.
$ErrorActionPreference = 'Stop'
$nsis = "${env:ProgramFiles(x86)}\NSIS\makensis.exe"
if (-not (Test-Path $nsis)) { choco install nsis -y --no-progress | Select-Object -Last 3 }
$root = (Get-Location).Path
$setup = "$env:RUNNER_TEMP\setup.exe"
& $nsis /V2 /INPUTCHARSET UTF8 "/DFILES=$root\build\windows\x64\runner\Release\*" "/DOUT=$setup" /DVERSION=1.0.0 /DSIZE=1 `
  "/DICON=$root\windows\runner\resources\app_icon.ico" "$root\tool\installer.nsi"
if ($LASTEXITCODE) { throw 'makensis failed' }

$home_ = "$env:LOCALAPPDATA\Programs\Aqim"
$key = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\Aqim'
$links = "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\أقم.lnk", "$([Environment]::GetFolderPath('Desktop'))\أقم.lnk"
function Check($what, $isSo) { if (-not $isSo) { throw "Failed: $what" }; "OK: $what" }

Start-Process $setup '/S' -Wait
Check 'installs' (Test-Path "$home_\data\app.so")
Check 'is listed among the programs' ((Get-ItemProperty $key).DisplayName -eq 'أقم')
foreach ($link in $links) { Check "has $link" (Test-Path $link) }
Start-Process "$home_\aqim.exe"
Start-Sleep 8
Check 'runs from there' (@(Get-Process aqim).Count -eq 1)
Start-Process $setup '/S' -Wait
Check 'installs over a running copy' (Test-Path "$home_\aqim.exe")
Start-Process "$home_\uninstall.exe" '/S' -Wait
Start-Sleep 6
Check 'leaves nothing behind' (-not (Test-Path $home_) -and -not (Test-Path $key) -and -not (Test-Path $links[0]))
