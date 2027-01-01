import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:flutter/services.dart';
import 'package:material_ui/material_ui.dart';

/// What the app keeps and sends; the site shows the same text at /privacy.
class PrivacyScreen extends StatefulWidget {
  const PrivacyScreen({super.key});
  static const address = 'https://aqim.meysarasalem.workers.dev/privacy';

  @override
  State<PrivacyScreen> createState() => _PrivacyScreenState();
}

class _PrivacyScreenState extends State<PrivacyScreen> {
  late final Future<String> _text = rootBundle.loadString(
    'assets/data/privacy.txt',
  );

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('سياسة الخصوصية')),
    body: FutureBuilder(
      future: _text,
      builder: (_, text) => PageBody(
        children: [
          if (text.data case final data?) PlainText(data),
          const SizedBox(height: 20),
          const SelectableText(
            PrivacyScreen.address,
            textDirection: TextDirection.ltr,
            textAlign: TextAlign.end,
          ),
        ],
      ),
    ),
  );
}

/// Lines of text: "# " opens a part and "- " an item of a list.
class PlainText extends StatelessWidget {
  const PlainText(this.text, {super.key});
  final String text;

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      for (final line in text.trim().split('\n'))
        if (line.startsWith('# '))
          Padding(
            padding: const EdgeInsets.only(top: 20, bottom: 6),
            child: Semantics(
              header: true,
              child: Text(
                line.substring(2),
                style: TextStyle(
                  fontSize: 17,
                  fontWeight: FontWeight.w700,
                  color: AqimColors.dawn,
                ),
              ),
            ),
          )
        else
          Padding(
            padding: const EdgeInsets.only(bottom: 8),
            child: line.startsWith('- ')
                ? Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('•  ', style: TextStyle(height: 1.7)),
                      Expanded(
                        child: Text(
                          line.substring(2),
                          style: const TextStyle(height: 1.7),
                        ),
                      ),
                    ],
                  )
                : Text(line, style: const TextStyle(height: 1.7)),
          ),
    ],
  );
}
