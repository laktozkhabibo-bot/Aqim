# Runs the release build as a user has it, and photographs it.
$ErrorActionPreference = 'Stop'
$exe = Resolve-Path 'build/windows/x64/runner/Release/aqim.exe'
$out = New-Item -ItemType Directory -Force 'build/pictures'
$data = New-Item -ItemType Directory -Force "$env:APPDATA/Maysara Al-Issawi/Aqim"

$settings = '{"place":{"name":"مكة المكرمة، السعودية","lat":21.42,"lon":39.83,"country":"SA","gps":false},"adjustments":[0,0,0,0,0],"onboarded":true,"theme":"THEME"}'

Add-Type -AssemblyName System.Drawing, System.Windows.Forms
Add-Type @'
using System; using System.Runtime.InteropServices;
public static class Win {
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] public static extern IntPtr FindWindowW(string c, string t);
  [DllImport("user32.dll")] public static extern bool IsWindowVisible(IntPtr w);
  [DllImport("user32.dll")] public static extern bool PostMessageW(IntPtr w, uint m, IntPtr a, IntPtr b);
  [DllImport("user32.dll")] public static extern bool GetWindowRect(IntPtr w, out R r);
  [DllImport("user32.dll")] public static extern bool SetCursorPos(int x, int y);
  [DllImport("user32.dll")] public static extern void mouse_event(uint f, uint x, uint y, uint d, IntPtr e);
  public struct R { public int L, T, Rt, B; }
}
'@
function Window { [Win]::FindWindowW('FLUTTER_RUNNER_WIN32_WINDOW', [NullString]::Value) }
function Picture($name) {
  $size = [Windows.Forms.SystemInformation]::VirtualScreen
  $map = New-Object Drawing.Bitmap $size.Width, $size.Height
  $pen = [Drawing.Graphics]::FromImage($map)
  $pen.CopyFromScreen($size.Location, [Drawing.Point]::Empty, $size.Size)
  $map.Save("$out/$name.png")
}
function Click($x, $y) {
  $r = New-Object Win+R
  [Win]::GetWindowRect((Window), [ref]$r) | Out-Null
  [Win]::SetCursorPos($r.L + $x, $r.T + $y) | Out-Null
  Start-Sleep -Milliseconds 300
  [Win]::mouse_event(2, 0, 0, 0, 0); [Win]::mouse_event(4, 0, 0, 0, 0)
  Start-Sleep 3
}
function Check($what, $isSo) {
  if (-not $isSo) {
    Get-Process aqim -ErrorAction SilentlyContinue | Format-List Id, StartTime, MainWindowHandle, MainWindowTitle | Out-String
    Get-WinEvent -FilterHashtable @{ LogName = 'Application'; Level = 2 } -MaxEvents 3 -ErrorAction SilentlyContinue | Format-List Message | Out-String
    Picture 'failed'; throw "Failed: $what"
  }
  "OK: $what"
}
function Launch($theme, $arguments) {
  $json = @{ 'flutter.settings' = $settings.Replace('THEME', $theme) } | ConvertTo-Json
  [IO.File]::WriteAllText("$data/shared_preferences.json", $json)
  if ($arguments) { Start-Process $exe $arguments } else { Start-Process $exe }
  Start-Sleep 14
}
function Quit { Get-Process aqim -ErrorAction SilentlyContinue | Stop-Process; Start-Sleep 2 }

Get-ChildItem (Split-Path $exe) | Select-Object Name, Length | Out-String

Launch 'light'
Check 'the window opens' ([Win]::IsWindowVisible((Window)))
Picture 'home-light'
Click 150 95
Picture 'settings-light'

# Closing hides it beside the clock; opening it again shows the same one.
[Win]::PostMessageW((Window), 0x10, 0, 0) | Out-Null
Start-Sleep 2
Check 'closing keeps it running' (@(Get-Process aqim).Count -eq 1)
Check 'closing hides the window' (-not [Win]::IsWindowVisible((Window)))
Start-Process $exe
Start-Sleep 4
Check 'there is only ever one' (@(Get-Process aqim).Count -eq 1)
Check 'opening again shows it' ([Win]::IsWindowVisible((Window)))
Quit

Launch 'light' '--hidden'
Check 'starts hidden with Windows' (-not [Win]::IsWindowVisible((Window)))

Quit

# The clock is moved to twenty seconds before dhuhr in Makkah on that day.
Set-Date ([DateTime]::SpecifyKind('2027-01-07 09:27:40', 'Utc').ToLocalTime()) | Out-Null
Launch 'dark'
Start-Sleep 10
Picture 'adhan-dark'
# It lasts 79 seconds, and is heard to its end.
Start-Sleep 60
Picture 'adhan-near-its-end'
Start-Sleep 30
Picture 'adhan-over'
Quit
Set-Service w32time -StartupType Manual; Start-Service w32time; w32tm /resync /force | Out-Null
