String _two(int value) => value.toString().padLeft(2, '0');

/// 12-hour clock as read in Arabic: "4:05 ص".
String formatTime(DateTime time) {
  final hour = time.hour % 12 == 0 ? 12 : time.hour % 12;
  return '$hour:${_two(time.minute)} ${time.hour < 12 ? 'ص' : 'م'}';
}

/// Countdown as h:mm:ss.
String formatCountdown(Duration left) {
  final seconds = left.isNegative ? 0 : left.inSeconds;
  return '${seconds ~/ 3600}:${_two(seconds ~/ 60 % 60)}:${_two(seconds % 60)}';
}

const _weekdays = [
  'الإثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
  'الأحد',
];

const _months = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

/// "الجمعة 5 يناير".
String formatDay(DateTime day) =>
    '${_weekdays[day.weekday - 1]} ${day.day} ${_months[day.month - 1]}';

/// Strips diacritics and unifies letter variants so searches match loosely.
String foldArabic(String text) => text
    .replaceAll(RegExp('[\u064B-\u0652\u0670\u0640]'), '')
    .replaceAll(RegExp('[أإآٱ]'), 'ا')
    .replaceAll('ة', 'ه')
    .replaceAll('ى', 'ي')
    .toLowerCase()
    .trim();
