#ifndef RUNNER_DESKTOP_H_
#define RUNNER_DESKTOP_H_

#include <flutter/binary_messenger.h>
#include <flutter/encodable_value.h>
#include <flutter/method_channel.h>
#include <windows.h>

#include <shellapi.h>

#include <memory>
#include <optional>
#include <string>

// The message a second copy of the app sends to the first: show yourself.
UINT ShowWindowMessage();

// What a computer adds to the app: the icon beside the clock, notifications,
// starting with Windows, and choosing a file. Serves lib/data/windows_system.dart.
class Desktop {
 public:
  Desktop(HWND window, flutter::BinaryMessenger* messenger);
  ~Desktop();

  // Handles the messages of the icon, and closing the window, which only
  // hides it. Empty when the message is not for this class.
  std::optional<LRESULT> Handle(UINT message, WPARAM wparam, LPARAM lparam);

 private:
  void Call(const flutter::MethodCall<flutter::EncodableValue>& call,
            std::unique_ptr<flutter::MethodResult<flutter::EncodableValue>>
                result);
  void AddIcon();
  void Notify(const std::wstring& title, const std::wstring& text);
  void Show();
  void OpenMenu();

  HWND window_;
  NOTIFYICONDATAW icon_ = {};
  UINT taskbar_created_;
  bool is_adhan_on_ = false;
  std::unique_ptr<flutter::MethodChannel<flutter::EncodableValue>> channel_;
};

#endif  // RUNNER_DESKTOP_H_
