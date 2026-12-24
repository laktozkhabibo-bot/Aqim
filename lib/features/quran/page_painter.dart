import 'dart:math';

import 'package:aqim/data/mushaf.dart';
import 'package:aqim/data/reading.dart';
import 'package:material_ui/material_ui.dart';

/// The two papers the mushaf can be read on.
class Paper {
  const Paper({
    required this.ground,
    required this.ink,
    required this.gold,
    required this.faint,
    required this.selection,
  });
  final Color ground;
  final Color ink;
  final Color gold;
  final Color faint;
  final Color selection;

  static const day = Paper(
    ground: Color(0xFFFDF8EC),
    ink: Color(0xFF181612),
    gold: Color(0xFFB98F4A),
    faint: Color(0xFF6E6350),
    selection: Color(0x40E8B26A),
  );
  static const night = Paper(
    ground: Color(0xFF14212A),
    ink: Color(0xFFE9E4D6),
    gold: Color(0xFFB9985F),
    faint: Color(0xFF9FAFB6),
    selection: Color(0x40E8B26A),
  );
}

Color markColor(MarkKind kind) => switch (kind) {
  MarkKind.reading => const Color(0xFFD9973C),
  MarkKind.memorising => const Color(0xFF4F9D7A),
  MarkKind.review => const Color(0xFF5B8FC4),
};

class _Word {
  const _Word(this.painter, this.left, this.right, this.ayah);
  final TextPainter painter;
  final double left;
  final double right;
  final int? ayah;
}

class _PlacedLine {
  const _PlacedLine(this.kind, this.top, this.baseline, this.words);
  final LineKind kind;
  final double top;
  final double baseline;
  final List<_Word> words;
}

/// A page's words set in place for one size: measured once, painted often.
class PageLayout {
  PageLayout(MushafPage page, this.size, Paper paper) {
    const probe = 100.0;
    final widths = [
      for (final line in page.lines)
        [
          for (final glyph in line.glyphs.runes)
            _word(
                  String.fromCharCode(glyph),
                  _family(page, line),
                  probe,
                  null,
                ).width /
                probe,
        ],
    ];
    double sum(List<double> row) => row.fold(0, (a, b) => a + b);
    // The opening two pages are set larger, as in print.
    final floor = page.number <= 2 ? 13.6 : 15.6;
    var widest = floor;
    for (final (i, line) in page.lines.indexed) {
      if (line.kind == LineKind.text) widest = max(widest, sum(widths[i]));
    }
    final em = min(size.width / widest, size.height / (15 * _tightestPitch));
    pitch = min(size.height / 15, em * _loosestPitch);
    final column = min(size.width, em * widest * 1.02);
    final used = page.number <= 2 ? page.lines.last.slot : 15;
    final top = (size.height - pitch * used) / 2;
    for (final (i, line) in page.lines.indexed) {
      final isHeader = line.kind == LineKind.surahHeader;
      final fontSize = isHeader ? em * 1.12 : em;
      final natural = sum(widths[i]) * fontSize;
      final fills = line.kind == LineKind.text && natural > column * 0.9;
      final gap = fills && widths[i].length > 1
          ? (column - natural) / (widths[i].length - 1)
          : 0.0;
      var right = (size.width + (fills ? column : natural)) / 2;
      final words = <_Word>[];
      for (final (j, glyph) in line.glyphs.runes.indexed) {
        final width = widths[i][j] * fontSize;
        words.add(
          _Word(
            _word(
              String.fromCharCode(glyph),
              _family(page, line),
              fontSize,
              paper.ink,
            ),
            right - width,
            right,
            line.ayahs.isEmpty ? null : line.ayahs[j],
          ),
        );
        right -= width + gap;
      }
      final lineTop = top + (line.slot - 1) * pitch;
      _lines.add(
        _PlacedLine(line.kind, lineTop, lineTop + pitch / 2 + em * 0.3, words),
      );
    }
    _column = column;
  }

  static const _tightestPitch = 1.6;
  static const _loosestPitch = 2.25;

  static String _family(MushafPage page, MushafLine line) =>
      switch (line.kind) {
        LineKind.text => pageFont(page.font),
        LineKind.basmala => pageFont(1),
        LineKind.surahHeader => headerFont,
      };

  static TextPainter _word(
    String glyph,
    String family,
    double size,
    Color? ink,
  ) => TextPainter(
    text: TextSpan(
      text: glyph,
      style: TextStyle(fontFamily: family, fontSize: size, color: ink),
    ),
    textDirection: TextDirection.ltr,
  )..layout();

  final Size size;
  late final double pitch;
  late final double _column;
  final _lines = <_PlacedLine>[];

  /// The ayah under [point], or null.
  int? ayahAt(Offset point) {
    for (final line in _lines) {
      if (point.dy < line.top || point.dy >= line.top + pitch) continue;
      for (final word in line.words) {
        if (point.dx >= word.left - 4 && point.dx <= word.right + 4) {
          return word.ayah;
        }
      }
    }
    return null;
  }

  void dispose() {
    for (final line in _lines) {
      for (final word in line.words) {
        word.painter.dispose();
      }
    }
  }
}

/// Paints a [PageLayout] with its surah frames, selection and bookmarks.
class PagePainter extends CustomPainter {
  PagePainter({
    required this.layout,
    required this.paper,
    required this.marks,
    this.selected,
  });
  final PageLayout layout;
  final Paper paper;
  final List<Mark> marks;
  final int? selected;

  @override
  void paint(Canvas canvas, Size size) {
    final colors = {
      for (final mark in marks) mark.ayah: markColor(mark.kind).withAlpha(46),
      ?selected: paper.selection,
    };
    for (final line in layout._lines) {
      if (line.kind == LineKind.surahHeader) _frame(canvas, size, line.top);
      _tint(canvas, line, colors);
      for (final word in line.words) {
        final ascent = word.painter.computeDistanceToActualBaseline(
          TextBaseline.alphabetic,
        );
        word.painter.paint(canvas, Offset(word.left, line.baseline - ascent));
      }
    }
  }

  void _tint(Canvas canvas, _PlacedLine line, Map<int, Color> colors) {
    if (colors.isEmpty) return;
    for (final (i, word) in line.words.indexed) {
      final color = colors[word.ayah];
      if (color == null) continue;
      // Reaches the next word of the same ayah, so the tint has no gaps.
      final next = i + 1 < line.words.length ? line.words[i + 1] : null;
      final left = next?.ayah == word.ayah ? next!.right : word.left;
      canvas.drawRect(
        Rect.fromLTRB(
          left,
          line.top + layout.pitch * 0.05,
          word.right,
          line.top + layout.pitch * 0.97,
        ),
        Paint()..color = color,
      );
    }
  }

  void _frame(Canvas canvas, Size size, double top) {
    final height = layout.pitch * 0.86;
    final box = Rect.fromCenter(
      center: Offset(size.width / 2, top + layout.pitch / 2),
      width: layout._column,
      height: height,
    );
    final line = Paint()
      ..style = PaintingStyle.stroke
      ..color = paper.gold
      ..strokeWidth = 1.4;
    canvas
      ..drawRect(box, Paint()..color = paper.gold.withAlpha(24))
      ..drawRect(box, line);
    line.strokeWidth = 0.7;
    canvas.drawRect(box.deflate(3), line);
    for (final side in [-1, 1]) {
      final centre = Offset(
        box.center.dx + side * box.width * 0.36,
        box.center.dy,
      );
      _star(canvas, centre, height * 0.3, line);
      canvas
        ..drawLine(
          Offset(centre.dx - height * 0.75, centre.dy),
          Offset(centre.dx - height * 0.36, centre.dy),
          line,
        )
        ..drawLine(
          Offset(centre.dx + height * 0.36, centre.dy),
          Offset(centre.dx + height * 0.75, centre.dy),
          line,
        );
    }
  }

  /// The eight-pointed star of mushaf margins: two squares, one turned.
  void _star(Canvas canvas, Offset centre, double radius, Paint paint) {
    for (final turn in [0.0, pi / 4]) {
      final path = Path();
      for (var i = 0; i < 4; i++) {
        final at = centre + Offset.fromDirection(turn + i * pi / 2, radius);
        i == 0 ? path.moveTo(at.dx, at.dy) : path.lineTo(at.dx, at.dy);
      }
      canvas.drawPath(path..close(), paint);
    }
  }

  @override
  bool shouldRepaint(PagePainter old) =>
      old.layout != layout ||
      old.selected != selected ||
      old.marks != marks ||
      old.paper != paper;
}
