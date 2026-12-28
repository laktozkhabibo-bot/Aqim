#include <flutter/dart_project.h>
#include <flutter/flutter_view_controller.h>
#include <windows.h>

#include <algorithm>
#include <string>
#include <vector>

#include "desktop.h"
#include "flutter_window.h"
#include "utils.h"

namespace {

constexpr wchar_t kTitle[] = L"\u0623\u0642\u0645";

}  // namespace

int APIENTRY wWinMain(_In_ HINSTANCE instance, _In_opt_ HINSTANCE prev,
                      _In_ wchar_t *command_line, _In_ int show_command) {
  // A second copy would call the adhan twice: it shows the first instead.
  ::CreateMutexW(nullptr, TRUE, L"Local\\AqimIsRunning");
  if (::GetLastError() == ERROR_ALREADY_EXISTS) {
    if (HWND first = ::FindWindowW(L"FLUTTER_RUNNER_WIN32_WINDOW", kTitle)) {
      ::AllowSetForegroundWindow(ASFW_ANY);
      ::PostMessageW(first, ShowWindowMessage(), 0, 0);
    }
    return EXIT_SUCCESS;
  }

  // Attach to console when present (e.g., 'flutter run') or create a
  // new console when running with a debugger.
  if (!::AttachConsole(ATTACH_PARENT_PROCESS) && ::IsDebuggerPresent()) {
    CreateAndAttachConsole();
  }

  // Initialize COM, so that it is available for use in the library and/or
  // plugins.
  ::CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED);

  flutter::DartProject project(L"data");

  std::vector<std::string> command_line_arguments =
      GetCommandLineArguments();

  const bool is_hidden =
      std::find(command_line_arguments.begin(), command_line_arguments.end(),
                "--hidden") != command_line_arguments.end();
  project.set_dart_entrypoint_arguments(std::move(command_line_arguments));

  FlutterWindow window(project, is_hidden);
  Win32Window::Point origin(60, 40);
  // No larger than the screen leaves room for.
  RECT work;
  ::SystemParametersInfoW(SPI_GETWORKAREA, 0, &work, 0);
  const double scale = ::GetDpiForSystem() / 96.0;
  const auto fitting = [scale](unsigned int wanted, LONG room, unsigned int at) {
    return std::min(wanted, static_cast<unsigned int>(room / scale) - 2 * at);
  };
  Win32Window::Size size(fitting(1180, work.right - work.left, origin.x),
                         fitting(800, work.bottom - work.top, origin.y));
  if (!window.Create(kTitle, origin, size)) {
    return EXIT_FAILURE;
  }
  window.SetQuitOnClose(true);

  ::MSG msg;
  while (::GetMessage(&msg, nullptr, 0, 0)) {
    ::TranslateMessage(&msg);
    ::DispatchMessage(&msg);
  }

  ::CoUninitialize();
  return EXIT_SUCCESS;
}
