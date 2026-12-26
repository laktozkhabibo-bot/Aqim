import 'package:aqim/core/motion.dart';
import 'package:aqim/core/theme.dart';
import 'package:material_ui/material_ui.dart';

/// Scrolls, and keeps lines readable on wide screens.
class PageBody extends StatelessWidget {
  const PageBody({required this.children, this.maxWidth = 680, super.key});
  final List<Widget> children;
  final double maxWidth;

  @override
  Widget build(BuildContext context) => SafeArea(
    child: LayoutBuilder(
      builder: (context, box) {
        final spare = (box.maxWidth - maxWidth) / 2;
        final side = spare > 20 ? spare : 20.0;
        return ListView(
          padding: EdgeInsets.fromLTRB(side, 12, side, 32),
          children: children,
        );
      },
    ),
  );
}

/// A raised surface for content that opens or stands alone.
class Panel extends StatelessWidget {
  const Panel({required this.child, this.onTap, this.color, super.key});
  final Widget child;
  final VoidCallback? onTap;
  final Color? color;

  @override
  Widget build(BuildContext context) {
    final surface = Material(
      color: color ?? AqimColors.deep,
      borderRadius: BorderRadius.circular(20),
      clipBehavior: Clip.antiAlias,
      child: InkWell(
        onTap: onTap,
        child: Padding(padding: const EdgeInsets.all(20), child: child),
      ),
    );
    return onTap == null ? surface : Pressable(child: surface);
  }
}

/// Quiet secondary text.
class Muted extends StatelessWidget {
  const Muted(this.text, {this.align, super.key});
  final String text;
  final TextAlign? align;

  @override
  Widget build(BuildContext context) => Text(
    text,
    textAlign: align,
    style: const TextStyle(color: AqimColors.muted, fontSize: 14, height: 1.6),
  );
}

/// Asks before something that cannot be undone.
Future<bool> confirm(
  BuildContext context, {
  required String title,
  required String text,
  required String action,
}) async =>
    await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        backgroundColor: AqimColors.deep,
        title: Text(title),
        content: Text(text),
        actions: [
          TextButton(
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('إلغاء'),
          ),
          TextButton(
            onPressed: () => Navigator.of(context).pop(true),
            child: Text(action),
          ),
        ],
      ),
    ) ??
    false;

/// Text in which the ayahs, marked ﴿﴾, stand out.
class AyahText extends StatelessWidget {
  const AyahText(this.text, {this.style, this.ayahStyle, super.key});
  static final _ayah = RegExp('﴿[^﴾]*﴾');
  final String text;
  final TextStyle? style;
  final TextStyle? ayahStyle;

  @override
  Widget build(BuildContext context) {
    final spans = <TextSpan>[];
    var from = 0;
    for (final match in _ayah.allMatches(text)) {
      spans
        ..add(TextSpan(text: text.substring(from, match.start)))
        ..add(TextSpan(text: match[0], style: ayahStyle));
      from = match.end;
    }
    spans.add(TextSpan(text: text.substring(from)));
    return Text.rich(TextSpan(children: spans), style: style);
  }
}
