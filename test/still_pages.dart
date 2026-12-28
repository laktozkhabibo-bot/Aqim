import 'package:aqim/features/quran/mushaf_page.dart';
import 'package:aqim/features/quran/page_painter.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:material_ui/material_ui.dart';

/// Watches the mushaf's pages from frame to frame for what makes them tremble.
class StillPages {
  final faults = <String>{};
  var _shown = <int, PrintedPage>{};

  static final _papers = find.byWidgetPredicate(
    (w) => w is CustomPaint && w.painter is PagePainter,
  );

  /// Where every page on the screen begins, in screen pixels.
  Map<int, Offset> look({required int atLeast}) {
    final places = <int, Offset>{};
    final shown = <int, PrintedPage>{};
    for (final element in _papers.evaluate()) {
      final box = element.renderObject! as RenderBox;
      final scale = MediaQuery.devicePixelRatioOf(element);
      final width = MediaQuery.sizeOf(element).width;
      final place = box.localToGlobal(Offset.zero);
      if (place.dx >= width || place.dx + box.size.width <= 0) continue;
      final number = element
          .findAncestorWidgetOfExactType<MushafPageView>()!
          .number;
      places[number] = place * scale;
      final page =
          ((element.widget as CustomPaint).painter! as PagePainter).page;
      if (!page.isPrinted) faults.add('$number is not printed');
      shown[number] = page;
      if (!identical(_shown[number] ?? page, page)) {
        faults.add('$number was drawn again');
      }
      final x = place.dx * scale;
      if ((x - x.round()).abs() > 0.01) faults.add('$number is between pixels');
    }
    if (places.length < atLeast) faults.add('only ${places.length} shown');
    _shown = shown;
    return places;
  }
}
