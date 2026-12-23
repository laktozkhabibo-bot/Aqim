import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:material_ui/material_ui.dart';

/// Sayyid al-istighfar, worded as in Sahih al-Bukhari 6306.
class IstighfarScreen extends StatelessWidget {
  const IstighfarScreen({super.key});

  static const _dua =
      'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، '
      'وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، '
      'أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، '
      'أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، '
      'فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ';

  static const _virtue =
      'قال ﷺ: «وَمَنْ قَالَهَا مِنَ النَّهَارِ مُوقِنًا بِهَا، فَمَاتَ مِنْ يَوْمِهِ '
      'قَبْلَ أَنْ يُمْسِيَ، فَهُوَ مِنْ أَهْلِ الْجَنَّةِ، وَمَنْ قَالَهَا مِنَ اللَّيْلِ '
      'وَهْوَ مُوقِنٌ بِهَا، فَمَاتَ قَبْلَ أَنْ يُصْبِحَ، فَهْوَ مِنْ أَهْلِ الْجَنَّةِ»';

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('سيد الاستغفار')),
    body: SelectionArea(
      child: PageBody(
        children: [
          const SizedBox(height: 12),
          Text(_dua, style: scriptureStyle.copyWith(fontSize: 30, height: 2)),
          const SizedBox(height: 32),
          Text(
            _virtue,
            style: scriptureStyle.copyWith(
              fontSize: 20,
              color: AqimColors.dawn,
            ),
          ),
          const SizedBox(height: 12),
          const Muted('صحيح البخاري، 6306'),
        ],
      ),
    ),
  );
}
