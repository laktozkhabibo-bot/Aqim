#include "desktop.h"

#include <flutter/standard_method_codec.h>
#include <shobjidl.h>
#include <strsafe.h>

#include "resource.h"
#include "utils.h"

namespace {

constexpr UINT kIconMessage = WM_APP + 1;
constexpr UINT kIconId = 1;
constexpr UINT kOpen = 1;
constexpr UINT kStopAdhan = 2;
constexpr UINT kQuit = 3;
constexpr wchar_t kRunKey[] =
    L"Software\\Microsoft\\Windows\\CurrentVersion\\Run";
constexpr wchar_t kRunName[] = L"Aqim";

using flutter::EncodableMap;
using flutter::EncodableValue;

std::wstring Wide(const std::string& text) {
  int length = MultiByteToWideChar(CP_UTF8, 0, text.data(),
                                   static_cast<int>(text.size()), nullptr, 0);
  std::wstring wide(length, L'\0');
  MultiByteToWideChar(CP_UTF8, 0, text.data(), static_cast<int>(text.size()),
                      wide.data(), length);
  return wide;
}

template <typename T>
T Argument(const flutter::MethodCall<EncodableValue>& call, const char* name,
           T fallback) {
  const auto* map = std::get_if<EncodableMap>(call.arguments());
  if (!map) return fallback;
  auto found = map->find(EncodableValue(name));
  if (found == map->end()) return fallback;
  const T* value = std::get_if<T>(&found->second);
  return value ? *value : fallback;
}

bool StartsWithWindows() {
  return RegGetValueW(HKEY_CURRENT_USER, kRunKey, kRunName, RRF_RT_REG_SZ,
                      nullptr, nullptr, nullptr) == ERROR_SUCCESS;
}

void SetStartsWithWindows(bool on) {
  if (!on) {
    RegDeleteKeyValueW(HKEY_CURRENT_USER, kRunKey, kRunName);
    return;
  }
  wchar_t path[MAX_PATH];
  DWORD length = GetModuleFileNameW(nullptr, path, MAX_PATH);
  if (length == 0 || length == MAX_PATH) return;
  std::wstring command = L"\"" + std::wstring(path) + L"\" --hidden";
  RegSetKeyValueW(HKEY_CURRENT_USER, kRunKey, kRunName, REG_SZ,
                  command.c_str(),
                  static_cast<DWORD>((command.size() + 1) * sizeof(wchar_t)));
}

// The chosen file, or empty when the user backed out.
std::wstring PickSound(HWND owner) {
  std::wstring path;
  IFileOpenDialog* dialog = nullptr;
  if (FAILED(CoCreateInstance(CLSID_FileOpenDialog, nullptr, CLSCTX_ALL,
                              IID_PPV_ARGS(&dialog)))) {
    return path;
  }
  const COMDLG_FILTERSPEC types[] = {
      {L"\u0645\u0644\u0641 \u0635\u0648\u062a\u064a",
       L"*.mp3;*.ogg;*.opus;*.m4a;*.aac;*.wav;*.flac;*.wma"}};
  dialog->SetFileTypes(1, types);
  if (SUCCEEDED(dialog->Show(owner))) {
    IShellItem* item = nullptr;
    if (SUCCEEDED(dialog->GetResult(&item))) {
      PWSTR name = nullptr;
      if (SUCCEEDED(item->GetDisplayName(SIGDN_FILESYSPATH, &name))) {
        path = name;
        CoTaskMemFree(name);
      }
      item->Release();
    }
  }
  dialog->Release();
  return path;
}

}  // namespace

UINT ShowWindowMessage() {
  static const UINT message = RegisterWindowMessageW(L"AqimShowWindow");
  return message;
}

Desktop::Desktop(HWND window, flutter::BinaryMessenger* messenger)
    : window_(window),
      taskbar_created_(RegisterWindowMessageW(L"TaskbarCreated")) {
  AddIcon();
  channel_ = std::make_unique<flutter::MethodChannel<EncodableValue>>(
      messenger, "aqim/desktop", &flutter::StandardMethodCodec::GetInstance());
  channel_->SetMethodCallHandler(
      [this](const auto& call, auto result) { Call(call, std::move(result)); });
}

Desktop::~Desktop() { Shell_NotifyIconW(NIM_DELETE, &icon_); }

void Desktop::AddIcon() {
  icon_.cbSize = sizeof(icon_);
  icon_.hWnd = window_;
  icon_.uID = kIconId;
  icon_.uFlags = NIF_ICON | NIF_MESSAGE | NIF_TIP;
  icon_.uCallbackMessage = kIconMessage;
  icon_.hIcon = static_cast<HICON>(LoadImageW(
      GetModuleHandle(nullptr), MAKEINTRESOURCEW(IDI_APP_ICON), IMAGE_ICON,
      GetSystemMetrics(SM_CXSMICON), GetSystemMetrics(SM_CYSMICON),
      LR_SHARED));
  StringCchCopyW(icon_.szTip, ARRAYSIZE(icon_.szTip), L"\u0623\u0642\u0645");
  Shell_NotifyIconW(NIM_ADD, &icon_);
}

void Desktop::Notify(const std::wstring& title, const std::wstring& text) {
  NOTIFYICONDATAW note = icon_;
  note.uFlags = NIF_INFO;
  note.dwInfoFlags = NIIF_USER | NIIF_NOSOUND | NIIF_LARGE_ICON;
  note.hBalloonIcon = static_cast<HICON>(LoadImageW(
      GetModuleHandle(nullptr), MAKEINTRESOURCEW(IDI_APP_ICON), IMAGE_ICON,
      GetSystemMetrics(SM_CXICON), GetSystemMetrics(SM_CYICON), LR_SHARED));
  StringCchCopyW(note.szInfoTitle, ARRAYSIZE(note.szInfoTitle), title.c_str());
  StringCchCopyW(note.szInfo, ARRAYSIZE(note.szInfo), text.c_str());
  Shell_NotifyIconW(NIM_MODIFY, &note);
}

void Desktop::Show() {
  ShowWindow(window_, IsIconic(window_) ? SW_RESTORE : SW_SHOW);
  SetForegroundWindow(window_);
}

void Desktop::OpenMenu() {
  HMENU menu = CreatePopupMenu();
  AppendMenuW(menu, MF_STRING, kOpen,
              L"\u0627\u0641\u062a\u062d \u0623\u0642\u0645");
  if (is_adhan_on_) {
    AppendMenuW(menu, MF_STRING, kStopAdhan,
                L"\u0623\u0648\u0642\u0641 \u0627\u0644\u0623\u0630\u0627\u0646");
  }
  AppendMenuW(menu, MF_SEPARATOR, 0, nullptr);
  AppendMenuW(menu, MF_STRING, kQuit,
              L"\u0625\u0646\u0647\u0627\u0621 \u0627\u0644\u062a\u0637\u0628"
              L"\u064a\u0642");
  POINT cursor;
  GetCursorPos(&cursor);
  // Without this the menu stays open when the user clicks elsewhere.
  SetForegroundWindow(window_);
  UINT chosen = TrackPopupMenu(
      menu, TPM_RETURNCMD | TPM_RIGHTBUTTON | TPM_LAYOUTRTL, cursor.x,
      cursor.y, 0, window_, nullptr);
  DestroyMenu(menu);
  switch (chosen) {
    case kOpen:
      Show();
      break;
    case kStopAdhan:
      channel_->InvokeMethod("stopAdhan", nullptr);
      break;
    case kQuit:
      DestroyWindow(window_);
      break;
  }
}

std::optional<LRESULT> Desktop::Handle(UINT message, WPARAM wparam,
                                       LPARAM lparam) {
  // Explorer restarted, and lost the icon.
  if (message == taskbar_created_) {
    AddIcon();
    return 0;
  }
  if (message == ShowWindowMessage()) {
    Show();
    return 0;
  }
  switch (message) {
    case kIconMessage:
      switch (LOWORD(lparam)) {
        case WM_LBUTTONUP:
        case NIN_BALLOONUSERCLICK:
          Show();
          break;
        case WM_RBUTTONUP:
          OpenMenu();
          break;
      }
      return 0;
    case WM_CLOSE:
      ShowWindow(window_, SW_HIDE);
      return 0;
    case WM_GETMINMAXINFO: {
      double scale = GetDpiForWindow(window_) / 96.0;
      auto* limits = reinterpret_cast<MINMAXINFO*>(lparam);
      limits->ptMinTrackSize.x = static_cast<LONG>(380 * scale);
      limits->ptMinTrackSize.y = static_cast<LONG>(560 * scale);
      return 0;
    }
  }
  return std::nullopt;
}

void Desktop::Call(
    const flutter::MethodCall<EncodableValue>& call,
    std::unique_ptr<flutter::MethodResult<EncodableValue>> result) {
  const std::string& name = call.method_name();
  if (name == "notify") {
    Notify(Wide(Argument<std::string>(call, "title", "")),
           Wide(Argument<std::string>(call, "text", "")));
    result->Success();
  } else if (name == "adhanMenu") {
    is_adhan_on_ = Argument<bool>(call, "on", false);
    result->Success();
  } else if (name == "keepAwake") {
    SetThreadExecutionState(Argument<bool>(call, "on", false)
                                ? ES_CONTINUOUS | ES_DISPLAY_REQUIRED
                                : ES_CONTINUOUS);
    result->Success();
  } else if (name == "startsWithWindows") {
    result->Success(EncodableValue(StartsWithWindows()));
  } else if (name == "setStartsWithWindows") {
    SetStartsWithWindows(Argument<bool>(call, "on", false));
    result->Success();
  } else if (name == "pickSound") {
    std::wstring path = PickSound(window_);
    if (path.empty()) {
      result->Success();
    } else {
      result->Success(EncodableValue(Utf8FromUtf16(path.c_str())));
    }
  } else {
    result->NotImplemented();
  }
}
