; The Windows installer. Made by tool/pack_windows.sh, which gives FILES, OUT, ICON, SIZE and VERSION.
; Installs for the user alone, so Windows asks for no administrator.
Unicode true
SetCompressor lzma
!include MUI2.nsh
!include LogicLib.nsh

!define KEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\Aqim"

Name "أقم"
OutFile "${OUT}"
InstallDir "$LOCALAPPDATA\Programs\Aqim"
RequestExecutionLevel user
BrandingText " "
VIProductVersion "${VERSION}.0"
VIAddVersionKey ProductName "Aqim"
VIAddVersionKey FileDescription "Aqim setup"
VIAddVersionKey FileVersion "${VERSION}"
VIAddVersionKey LegalCopyright "Maysara Al-Issawi"

!define MUI_ICON "${ICON}"
!define MUI_UNICON "${ICON}"
!define MUI_FINISHPAGE_RUN "$INSTDIR\aqim.exe"
!define MUI_FINISHPAGE_RUN_TEXT "افتح أقم الآن"
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "Arabic"

; Closes a running copy, whose files could not be replaced.
!macro CloseApp
  nsExec::Exec 'taskkill /F /IM aqim.exe'
  Pop $0
  Sleep 500
!macroend

Section
  !insertmacro CloseApp
  SetOutPath "$INSTDIR"
  ; What an older version left behind.
  RMDir /r "$INSTDIR\data"
  File /r /x *.ogg "${FILES}"
  ; Sound does not get smaller.
  SetCompress off
  File /r "${FILES}.ogg"
  SetCompress auto
  CreateShortcut "$SMPROGRAMS\أقم.lnk" "$INSTDIR\aqim.exe"
  CreateShortcut "$DESKTOP\أقم.lnk" "$INSTDIR\aqim.exe"
  WriteUninstaller "$INSTDIR\uninstall.exe"
  WriteRegStr HKCU "${KEY}" "DisplayName" "أقم"
  WriteRegStr HKCU "${KEY}" "DisplayIcon" "$INSTDIR\aqim.exe"
  WriteRegStr HKCU "${KEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${KEY}" "Publisher" "ميسرة العيساوي"
  WriteRegStr HKCU "${KEY}" "UninstallString" '"$INSTDIR\uninstall.exe"'
  WriteRegStr HKCU "${KEY}" "QuietUninstallString" '"$INSTDIR\uninstall.exe" /S'
  WriteRegDWORD HKCU "${KEY}" "NoModify" 1
  WriteRegDWORD HKCU "${KEY}" "NoRepair" 1
  WriteRegDWORD HKCU "${KEY}" "EstimatedSize" ${SIZE}
SectionEnd

Section Uninstall
  !insertmacro CloseApp
  Delete "$SMPROGRAMS\أقم.lnk"
  Delete "$DESKTOP\أقم.lnk"
  RMDir /r "$INSTDIR\data"
  Delete "$INSTDIR\*.dll"
  Delete "$INSTDIR\aqim.exe"
  Delete "$INSTDIR\uninstall.exe"
  RMDir "$INSTDIR"
  DeleteRegValue HKCU "Software\Microsoft\Windows\CurrentVersion\Run" "Aqim"
  DeleteRegKey HKCU "${KEY}"
SectionEnd
