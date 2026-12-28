import 'dart:async';
import 'dart:math';
import 'dart:ui' as ui;

import 'package:aqim/data/mushaf.dart';
import 'package:aqim/features/quran/ornament.dart';
import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';

/// What the mushaf is printed on, and in which of its two styles.
class Paper {
  const Paper({
    required this.ground,
    required this.ink,
    required this.red,
    required this.gold,
    required this.faint,
    required this.banner,
    this.dyes,
  });
  final Color ground;
  final Color ink;

  /// For the Name and the pronouns that stand for it.
  final Color red;
  final Color gold;
  final Color faint;

  /// Fills the surah plaque, whose name is always written in light ink.
  final Color banner;

  /// The browns of the ornate print; null in the plain one.
  final Dyes? dyes;

  static Paper of({
    required bool isNight,
    required bool isCream,
    required bool isOrnate,
  }) {
    if (isNight) return isOrnate ? ornateNight : night;
    if (isCream) return isOrnate ? ornateCream : cream;
    return isOrnate ? ornateDay : day;
  }

  static const selection = Color(0x30E8B26A);
  static const selectedWord = Color(0x70E8B26A);
  static const marked = Color(0x24F08080);
  static const day = Paper(
    ground: Color(0xFFFFFFFF),
    ink: Color(0xFF223843),
    red: Color(0xFFD0202A),
    gold: Color(0xFFA67C37),
    faint: Color(0xFF5B6F79),
    banner: Color(0xFF223843),
  );
  static const cream = Paper(
    ground: _creamGround,
    ink: Color(0xFF223843),
    red: Color(0xFFD0202A),
    gold: Color(0xFF94692A),
    faint: Color(0xFF6B6350),
    banner: Color(0xFF223843),
  );
  static const _creamGround = Color(0xFFFFFCE8);
  static const ornateDay = Paper(
    ground: Color(0xFFFFFFFF),
    ink: Color(0xFF17130F),
    red: Color(0xFFE0262E),
    gold: Color(0xFF7D4E2D),
    faint: Color(0xFF6B6056),
    banner: Color(0xFF1F1712),
    dyes: Dyes.day,
  );
  static const ornateCream = Paper(
    ground: _creamGround,
    ink: Color(0xFF17130F),
    red: Color(0xFFE0262E),
    gold: Color(0xFF7D4E2D),
    faint: Color(0xFF6B6350),
    banner: Color(0xFF1F1712),
    dyes: Dyes.day,
  );
  static const ornateNight = Paper(
    ground: Color(0xFF14212A),
    ink: Color(0xFFE9E4D6),
    red: Color(0xFFFF7B74),
    gold: Color(0xFFC9A566),
    faint: Color(0xFF9FAFB6),
    banner: Color(0xFF0D161C),
    dyes: Dyes.night,
  );
  static const night = Paper(
    ground: Color(0xFF14212A),
    ink: Color(0xFFE9E4D6),
    red: Color(0xFFFF7B74),
    gold: Color(0xFFC9A566),
    faint: Color(0xFF9FAFB6),
    banner: Color(0xFF2C4653),
  );
}

/// The bookmark's ribbon, as solid colour.
const ribbonRed = Color(0xFFF08080);

/// One word of an ayah on its page.
class Spot {
  const Spot({
    required this.ayah,
    required this.glyph,
    required this.family,
    this.word,
  });
  final int ayah;

  /// Its place in the ayah from 0; null on an ayah's number or an ornament.
  final int? word;
  final String glyph;
  final String family;
}

class _Word {
  const _Word({
    required this.painter,
    required this.left,
    required this.right,
    this.spot,
    this.over,
    this.clip,
  });
  final TextPainter painter;
  final double left;
  final double right;
  final Spot? spot;

  /// The same word in the other ink, shown only inside [clip].
  final TextPainter? over;
  final Path? clip;
}

class _PlacedLine {
  const _PlacedLine(
    this.kind,
    this.top,
    this.height,
    this.baseline,
    this.scale,
    this.words,
    this.surah,
  );
  final LineKind kind;
  final double top;
  final double height;
  final double baseline;

  /// From the size words are set at to the size they are drawn at.
  final double scale;
  final List<_Word> words;

  /// The surah a plaque names.
  final Surah? surah;
}

/// A page's words set in place for one size: measured once, painted often.
class PageLayout {
  PageLayout(this._mushaf, int number, this.size, Paper paper) {
    final page = _mushaf.page(number);
    final inks = [
      for (final line in page.lines)
        [
          for (final (i, glyph) in line.glyphs.runes.indexed)
            _word(
              String.fromCharCode(glyph),
              _family(page, line),
              line.kind == LineKind.surahHeader
                  ? paper.dyes?.ink ?? _plaqueInk
                  : line.red.contains(i)
                  ? paper.red
                  : paper.ink,
            ),
        ],
    ];
    final widths = [
      for (final line in inks) [for (final word in line) word.width / _set],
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
    final counted = <int, int>{};
    for (final (i, line) in page.lines.indexed) {
      final isHeader = line.kind == LineKind.surahHeader;
      final fontSize = isHeader
          ? min(em, pitch * _tallestName) * (paper.dyes == null ? 1 : 1.24)
          : em;
      final natural = sum(widths[i]) * fontSize;
      final fills = line.kind == LineKind.text && natural > column * 0.9;
      final gap = fills && widths[i].length > 1
          ? (column - natural) / (widths[i].length - 1)
          : 0.0;
      var right = (size.width + (fills ? column : natural)) / 2;
      final words = <_Word>[];
      final family = _family(page, line);
      for (final (j, rune) in line.glyphs.runes.indexed) {
        final glyph = String.fromCharCode(rune);
        final width = widths[i][j] * fontSize;
        final outline = line.kind == LineKind.basmala
            ? line.name
            : line.blackIn[j];
        words.add(
          _Word(
            painter: inks[i][j],
            left: right - width,
            right: right,
            spot: line.ayahs.isEmpty
                ? null
                : _spot(line, j, glyph, family, counted),
            over: outline == null || outline.isEmpty
                ? null
                : _word(
                    glyph,
                    family,
                    line.kind == LineKind.basmala ? paper.red : paper.ink,
                  ),
            clip: outline == null ? null : _path(outline),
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
          fontSize / _set,
          words,
          isHeader ? _surahAt(page, i) : null,
        ),
      );
    }
    _column = column;
    _plaqueColors = (paper.banner, paper.gold);
    _dyes = paper.dyes;
    // The last glyph of an ayah is its number, not a word.
    for (final entry in counted.entries) {
      _wordCounts[entry.key] = entry.value - 1;
    }
  }

  /// Size words are set at; the canvas scales them, so no size needs a second
  /// measuring.
  static const _set = 100.0;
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

  static TextPainter _word(String glyph, String family, Color ink) =>
      TextPainter(
        text: TextSpan(
          text: glyph,
          style: TextStyle(fontFamily: family, fontSize: _set, color: ink),
        ),
        textDirection: TextDirection.ltr,
      )..layout();

  /// The surah whose plaque is line [index].
  Surah _surahAt(MushafPage page, int index) {
    for (final line in page.lines.skip(index)) {
      if (line.ayahs.isNotEmpty) return _mushaf.surahOf(line.ayahs.first);
    }
    // At the foot of a page, its first ayah is overleaf.
    return _mushaf.surahOf(page.lastAyah + 1);
  }

  static Spot _spot(
    MushafLine line,
    int index,
    String glyph,
    String family,
    Map<int, int> counted,
  ) {
    final ayah = line.ayahs[index];
    if (index == line.ornament) {
      return Spot(ayah: ayah, glyph: glyph, family: family);
    }
    final place = counted[ayah] ?? 0;
    counted[ayah] = place + 1;
    return Spot(ayah: ayah, word: place, glyph: glyph, family: family);
  }

  static Path _path(Outline outline) {
    final path = Path();
    for (final ring in outline) {
      path.addPolygon([
        for (var i = 0; i < ring.length; i += 2)
          Offset(ring[i] * _set / 1000, -ring[i + 1] * _set / 1000),
      ], true);
    }
    return path;
  }

  final Mushaf _mushaf;
  final Size size;
  late final double pitch;
  late final double _column;
  late final (Color banner, Color gold) _plaqueColors;
  late final Dyes? _dyes;
  final _lines = <_PlacedLine>[];
  final _wordCounts = <int, int>{};

  /// How many words [ayah] has on this page; no ayah runs over a page's end.
  int wordsIn(int ayah) => _wordCounts[ayah] ?? 0;

  /// The word under [point], or null.
  Spot? spotAt(Offset point) {
    for (final line in _lines) {
      if (point.dy < line.top || point.dy >= line.top + line.height) continue;
      for (final word in line.words) {
        if (point.dx < word.left - 4 || point.dx > word.right + 4) continue;
        final spot = word.spot;
        if (spot?.word == null || spot!.word! < wordsIn(spot.ayah)) return spot;
        return Spot(ayah: spot.ayah, glyph: spot.glyph, family: spot.family);
      }
    }
    return null;
  }

  /// Every word and plaque; nothing here changes while reading.
  void paint(Canvas canvas) {
    for (final line in _lines) {
      if (line.kind == LineKind.surahHeader) _plaque(canvas, line);
      for (final word in line.words) {
        final spot = word.spot;
        if (_dyes != null &&
            spot?.word != null &&
            spot!.word! >= wordsIn(spot.ayah)) {
          paintAyahNumber(
            canvas,
            Offset((word.left + word.right) / 2, line.top + line.height * 0.52),
            min(pitch * 0.76, (word.right - word.left) * 1.16),
            _mushaf.numberInSurah(spot.ayah),
          );
          continue;
        }
        final ascent = word.painter.computeDistanceToActualBaseline(
          TextBaseline.alphabetic,
        );
        canvas
          ..save()
          ..translate(word.left, line.baseline)
          ..scale(line.scale);
        word.painter.paint(canvas, Offset(0, -ascent));
        final clip = word.clip;
        if (word.over != null && clip != null) {
          canvas.clipPath(clip);
          word.over!.paint(canvas, Offset(0, -ascent));
        }
        canvas.restore();
      }
    }
  }

  /// The surah's name on a plaque with pointed ends, as on a book's spine,
  /// held by a thin gold line that runs to the margins.
  void _plaque(Canvas canvas, _PlacedLine header) {
    final (banner, line) = _plaqueColors;
    if (_dyes case final dyes?) {
      SurahPlaque(
        box: Rect.fromCenter(
          center: Offset(
            size.width / 2,
            header.top + header.height * _plaqueCentre,
          ),
          width: _column,
          height: min(pitch * 1.16, _column * 0.15),
        ),
        order: header.surah!.number,
        ayahs: header.surah!.ayahCount,
        dyes: dyes,
      ).paint(canvas);
      return;
    }
    final height = pitch * 0.98;
    final centre = Offset(
      size.width / 2,
      header.top + header.height * _plaqueCentre,
    );
    final half = min(_column * 0.33, height * 3.3);
    final gold = Paint()
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round
      ..color = line
      ..strokeWidth = 1.1;
    canvas
      ..drawPath(
        _plaqueShape(centre, half, height / 2),
        Paint()..color = banner,
      )
      ..drawPath(
        _plaqueShape(centre, half - height * 0.13, height * 0.41),
        gold..color = const Color(0xFFE8B26A),
      );
    gold.color = line;
    for (final side in [-1, 1]) {
      final tip = centre.dx + side * half;
      final dot = Offset(tip + side * height * 0.32, centre.dy);
      final edge = centre.dx + side * _column / 2;
      canvas
        ..drawCircle(dot, height * 0.055, Paint()..color = line)
        ..drawLine(
          Offset(dot.dx + side * height * 0.2, centre.dy),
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

  void dispose() {
    for (final line in _lines) {
      for (final word in line.words) {
        word.painter.dispose();
        word.over?.dispose();
      }
    }
  }
}

/// A page ready to show: its layout, and once drawn, one picture of it.
/// Moving a picture is far lighter than drawing 150 words on every frame.
class PrintedPage extends ChangeNotifier {
  PrintedPage(this.layout, this.scale) {
    unawaited(_print());
  }
  final PageLayout layout;

  /// Screen pixels in one unit.
  final double scale;
  ui.Image? _image;
  bool _isGone = false;

  Future<void> _print() async {
    final recorder = ui.PictureRecorder();
    layout.paint(Canvas(recorder)..scale(scale));
    final picture = recorder.endRecording();
    final image = await picture.toImage(
      max(1, (layout.size.width * scale).ceil()),
      max(1, (layout.size.height * scale).ceil()),
    );
    picture.dispose();
    if (_isGone) return image.dispose();
    _image = image;
    notifyListeners();
  }

  void paint(Canvas canvas) {
    final image = _image;
    if (image == null) return layout.paint(canvas);
    canvas
      ..save()
      ..scale(1 / scale)
      ..drawImage(
        image,
        Offset.zero,
        Paint()..filterQuality = FilterQuality.low,
      )
      ..restore();
  }

  @override
  void dispose() {
    _isGone = true;
    _image?.dispose();
    layout.dispose();
    super.dispose();
  }
}

/// Keeps the pages around the reader printed, so turning never waits.
class PagePress {
  PagePress(this._mushaf);

  /// Two open pages, and two on each side of them.
  static const _kept = 7;
  final Mushaf _mushaf;
  final _pages = <(int, Size, Paper, double), PrintedPage>{};
  (Size, Paper, double)? _latest;

  /// Page [number], whose fonts must be loaded.
  PrintedPage page(int number, Size size, Paper paper, double scale) {
    _latest = (size, paper, scale);
    final key = (number, size, paper, scale);
    final page =
        _pages.remove(key) ??
        PrintedPage(PageLayout(_mushaf, number, size, paper), scale);
    _pages[key] = page;
    while (_pages.length > _kept) {
      _pages.remove(_pages.keys.first)!.dispose();
    }
    return page;
  }

  /// Prints page [number] like the last one shown, before it is asked for.
  Future<void> prepare(int number) async {
    if (number < 1 || number > mushafPages) return;
    await loadPageFonts(_mushaf.page(number));
    final latest = _latest;
    if (latest == null) return;
    final (size, paper, scale) = latest;
    page(number, size, paper, scale);
  }

  void dispose() {
    _latest = null;
    for (final page in _pages.values) {
      page.dispose();
    }
    _pages.clear();
  }
}

/// Paints a [PrintedPage] over the tints of marked and chosen words.
class PagePainter extends CustomPainter {
  PagePainter({required this.page, required this.marked, this.selected})
    : super(repaint: page);
  final PrintedPage page;

  /// Ayahs with a bookmark.
  final Set<int> marked;
  final Spot? selected;

  @override
  void paint(Canvas canvas, Size size) {
    if (marked.isNotEmpty || selected != null) {
      for (final line in page.layout._lines) {
        _tint(canvas, line);
      }
    }
    page.paint(canvas);
  }

  void _tint(Canvas canvas, _PlacedLine line) {
    for (final (i, word) in line.words.indexed) {
      final spot = word.spot;
      if (spot == null) continue;
      final isSelected = spot.ayah == selected?.ayah;
      final isWord =
          isSelected && spot.word != null && spot.word == selected?.word;
      if (!isSelected && !marked.contains(spot.ayah)) continue;
      // Reaches the next word of the same ayah, so the tint has no gaps.
      final next = i + 1 < line.words.length ? line.words[i + 1] : null;
      final joins = next?.spot?.ayah == spot.ayah;
      Rect box(double left) => Rect.fromLTRB(
        left,
        line.top + page.layout.pitch * 0.05,
        word.right,
        line.top + page.layout.pitch * 0.97,
      );
      canvas.drawRect(
        box(joins ? next!.right : word.left),
        Paint()..color = isSelected ? Paper.selection : Paper.marked,
      );
      if (isWord) {
        canvas.drawRRect(
          RRect.fromRectAndRadius(box(word.left), const Radius.circular(6)),
          Paint()..color = Paper.selectedWord,
        );
      }
    }
  }

  @override
  bool shouldRepaint(PagePainter old) =>
      old.page != page ||
      old.selected != selected ||
      !setEquals(old.marked, marked);
}

/// The bookmark: a ribbon hanging over the page from its top edge.
class RibbonPainter extends CustomPainter {
  const RibbonPainter(this.shown);

  /// 0 hidden, 1 hanging in full.
  final double shown;

  @override
  void paint(Canvas canvas, Size size) {
    if (shown <= 0) return;
    final left = size.width * 0.073;
    final width = size.width * 0.058;
    final end = size.height * 0.17 * shown;
    final notch = width * 0.42;
    canvas.drawPath(
      Path()
        ..moveTo(left, 0)
        ..lineTo(left + width, 0)
        ..lineTo(left + width, end)
        ..lineTo(left + width / 2, end - notch)
        ..lineTo(left, end)
        ..close(),
      Paint()..color = ribbonRed.withAlpha(172),
    );
  }

  @override
  bool shouldRepaint(RibbonPainter old) => old.shown != shown;
}
