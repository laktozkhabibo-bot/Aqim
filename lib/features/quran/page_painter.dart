import 'dart:math';

import 'package:aqim/core/theme.dart';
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
    required this.banner,
  });
  final Color ground;
  final Color ink;
  final Color gold;
  final Color faint;

  /// Fills the surah plaque, whose name is always written in light ink.
  final Color banner;

  static const selection = Color(0x40E8B26A);
  static const day = Paper(
    ground: Color(0xFFFFFFFF),
    ink: AqimColors.ink,
    gold: Color(0xFFA67C37),
    faint: Color(0xFF5B6F79),
    banner: AqimColors.ink,
  );
  static const night = Paper(
    ground: Color(0xFF14212A),
    ink: Color(0xFFE9E4D6),
    gold: Color(0xFFC9A566),
    faint: Color(0xFF9FAFB6),
    banner: AqimColors.raised,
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
  const _PlacedLine(
    this.kind,
    this.top,
    this.height,
    this.baseline,
    this.words,
  );
  final LineKind kind;
  final double top;
  final double height;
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
    final slots = page.number <= 2 ? page.lines.last.slot : 15;
    final shares = List.filled(slots, 1.0);
    for (final line in page.lines) {
      shares[line.slot - 1] = _share(line.kind);
    }
    final rows = max(15, sum(shares)).toDouble();
    final em = min(size.width / widest, size.height / (rows * _tightestPitch));
    pitch = min(size.height / rows, em * _loosestPitch);
    final column = min(size.width, em * widest * 1.02);
    final top = (size.height - pitch * sum(shares)) / 2;
    for (final (i, line) in page.lines.indexed) {
      final isHeader = line.kind == LineKind.surahHeader;
      final fontSize = isHeader ? min(em, pitch * _tallestName) : em;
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
              isHeader ? _plaqueInk : paper.ink,
            ),
            right - width,
            right,
            line.ayahs.isEmpty ? null : line.ayahs[j],
          ),
        );
        right -= width + gap;
      }
      final lineTop = top + sum(shares.sublist(0, line.slot - 1)) * pitch;
      final height = shares[line.slot - 1] * pitch;
      _lines.add(
        _PlacedLine(
          line.kind,
          lineTop,
          height,
          isHeader
              ? lineTop + height * _plaqueCentre + line.inkMiddle * fontSize
              : lineTop + height / 2 + em * 0.3,
          words,
        ),
      );
    }
    _column = column;
  }

  static const _tightestPitch = 1.6;
  static const _loosestPitch = 2.25;
  static const _plaqueCentre = 0.46;

  /// Keeps the tallest surah name clear of the plaque's gold line.
  static const _tallestName = 0.5;
  static const _plaqueInk = Color(0xFFFFFFFF);

  /// Slots a line takes: the plaque and the basmala breathe more than text.
  static double _share(LineKind kind) => switch (kind) {
    LineKind.text => 1,
    LineKind.surahHeader => 1.3,
    LineKind.basmala => 1.15,
  };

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
      if (point.dy < line.top || point.dy >= line.top + line.height) continue;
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

/// Paints a [PageLayout] with its surah plaques, selection and bookmarks.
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
      ?selected: Paper.selection,
    };
    for (final line in layout._lines) {
      if (line.kind == LineKind.surahHeader) _plaque(canvas, size, line);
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

  /// The surah's name on a plaque with pointed ends, as on a book's spine,
  /// held by a thin gold line that runs to the margins.
  void _plaque(Canvas canvas, Size size, _PlacedLine header) {
    final height = layout.pitch * 0.98;
    final centre = Offset(
      size.width / 2,
      header.top + header.height * PageLayout._plaqueCentre,
    );
    final half = min(layout._column * 0.33, height * 3.3);
    final gold = Paint()
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round
      ..color = paper.gold
      ..strokeWidth = 1.1;
    canvas
      ..drawPath(
        _plaqueShape(centre, half, height / 2),
        Paint()..color = paper.banner,
      )
      ..drawPath(
        _plaqueShape(centre, half - height * 0.13, height * 0.41),
        gold..color = AqimColors.dawn,
      );
    gold.color = paper.gold;
    for (final side in [-1, 1]) {
      final tip = centre.dx + side * half;
      final star = Offset(tip + side * height * 0.42, centre.dy);
      final edge = centre.dx + side * layout._column / 2;
      _star(canvas, star, height * 0.17, gold);
      canvas
        ..drawCircle(star, height * 0.04, Paint()..color = paper.gold)
        ..drawLine(
          Offset(star.dx + side * height * 0.3, centre.dy),
          Offset(edge, centre.dy),
          gold,
        );
    }
  }

  /// A bar whose ends narrow through a curved shoulder to a point.
  Path _plaqueShape(Offset centre, double half, double rise) {
    final path = Path()..moveTo(centre.dx - half, centre.dy);
    void corner(int x, int y, {required bool outwards}) {
      final tip = Offset(centre.dx + x * half, centre.dy);
      final neck = Offset(
        centre.dx + x * (half - rise * 0.55),
        centre.dy + y * rise * 0.5,
      );
      final shoulder = Offset(
        centre.dx + x * (half - rise * 1.25),
        centre.dy + y * rise,
      );
      final low = Offset(neck.dx, centre.dy + y * rise * 0.12);
      final high = Offset(neck.dx, shoulder.dy);
      if (outwards) {
        path
          ..lineTo(shoulder.dx, shoulder.dy)
          ..quadraticBezierTo(high.dx, high.dy, neck.dx, neck.dy)
          ..quadraticBezierTo(low.dx, low.dy, tip.dx, tip.dy);
      } else {
        path
          ..quadraticBezierTo(low.dx, low.dy, neck.dx, neck.dy)
          ..quadraticBezierTo(high.dx, high.dy, shoulder.dx, shoulder.dy);
      }
    }

    corner(-1, -1, outwards: false);
    corner(1, -1, outwards: true);
    corner(1, 1, outwards: false);
    corner(-1, 1, outwards: true);
    return path..close();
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
