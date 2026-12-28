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

/// Digits as printed in the mushaf: ٠١٢٣٤٥٦٧٨٩.
String arabicDigits(int value) =>
    String.fromCharCodes('$value'.codeUnits.map((c) => c - 0x30 + 0x660));

/// Counts pages the way Arabic does: "صفحة واحدة", "3 صفحات", "12 صفحة".
String countPages(int count) => switch (count) {
  1 => 'صفحة واحدة',
  2 => 'صفحتان',
  _ when count % 100 >= 3 && count % 100 <= 10 => '$count صفحات',
  _ => '$count صفحة',
};

/// "يوم واحد", "يومان", "5 أيام", "12 يومًا".
String countDays(int count) => switch (count) {
  1 => 'يوم واحد',
  2 => 'يومان',
  _ when count % 100 >= 3 && count % 100 <= 10 => '$count أيام',
  _ => '$count يومًا',
};

/// After "since": "يومين", "5 أيام", "12 يومًا".
String awayFor(int days) => days == 2 ? 'يومين' : countDays(days);

/// "الآن", "منذ 5 د", "منذ 3 س", "منذ 4 ي".
String formatAgo(Duration ago) => switch (ago) {
  Duration(inMinutes: < 1) => 'الآن',
  Duration(inHours: < 1) => 'منذ ${ago.inMinutes} د',
  Duration(inDays: < 1) => 'منذ ${ago.inHours} س',
  _ => 'منذ ${ago.inDays} ي',
};

/// "Every so often" in words: 15 → "كل 15 دقيقة", 120 → "كل ساعتين".
String every(int minutes) => switch (minutes) {
  60 => 'كل ساعة',
  90 => 'كل ساعة ونصف',
  120 => 'كل ساعتين',
  > 120 && < 660 when minutes % 60 == 0 => 'كل ${minutes ~/ 60} ساعات',
  <= 10 => 'كل $minutes دقائق',
  _ => 'كل $minutes دقيقة',
};

/// The size of a download, as phones write it: "85 م.ب", "1.2 غ.ب".
String formatBytes(int bytes) {
  final mega = bytes / 1e6;
  return mega < 1000
      ? '${mega.ceil()} م.ب'
      : '${(mega / 1000).toStringAsFixed(1)} غ.ب';
}
