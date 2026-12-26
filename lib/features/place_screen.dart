import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/models.dart';
import 'package:aqim/data/places.dart';
import 'package:aqim/data/providers.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:geolocator/geolocator.dart';
import 'package:http/http.dart' as http;
import 'package:material_ui/material_ui.dart';

/// Changes the address from the times tab.
class PlaceScreen extends StatelessWidget {
  const PlaceScreen({super.key});

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('العنوان')),
    body: PageBody(
      children: [PlacePicker(onSaved: () => Navigator.of(context).pop())],
    ),
  );
}

/// GPS, search by name, or typed coordinates.
class PlacePicker extends ConsumerStatefulWidget {
  const PlacePicker({required this.onSaved, super.key});
  final VoidCallback onSaved;

  @override
  ConsumerState<PlacePicker> createState() => _PlacePickerState();
}

class _PlacePickerState extends ConsumerState<PlacePicker> {
  final _query = TextEditingController();
  List<Place> _results = const [];
  bool _locating = false;
  bool _searching = false;
  String? _error;
  LocateFailure? _failure;

  @override
  void dispose() {
    _query.dispose();
    super.dispose();
  }

  Future<void> _save(Place place) async {
    final notifier = ref.read(settingsProvider.notifier);
    await notifier.update(ref.read(settingsProvider).copyWith(place: place));
    if (mounted) widget.onSaved();
  }

  Future<void> _locate() async {
    setState(() {
      _locating = true;
      _error = null;
      _failure = null;
    });
    try {
      final place = await ref.read(placeFinderProvider).locate();
      if (mounted) await _save(place);
    } on LocateException catch (error) {
      if (!mounted) return;
      setState(() {
        _failure = error.failure;
        _error = switch (error.failure) {
          LocateFailure.serviceOff => 'خدمة الموقع مغلقة في هاتفك.',
          LocateFailure.denied => 'لم يُسمح بالموقع. ابحث عن عنوانك بالاسم.',
          LocateFailure.deniedForever =>
            'إذن الموقع مرفوض. فعّله من إعدادات التطبيق.',
          LocateFailure.timeout =>
            'لم تصل إشارة الموقع. اقترب من نافذة وأعد المحاولة.',
        };
      });
    } finally {
      if (mounted) setState(() => _locating = false);
    }
  }

  /// Waits for a pause in typing before searching.
  Future<void> _searchTowns(String text) async {
    await Future<void>.delayed(const Duration(milliseconds: 200));
    if (!mounted || _query.text != text) return;
    final towns = await ref.read(placeFinderProvider).searchTowns(text);
    if (mounted && _query.text == text) setState(() => _results = towns);
  }

  Future<void> _searchAddresses() async {
    final text = _query.text.trim();
    if (text.isEmpty) return;
    setState(() {
      _searching = true;
      _error = null;
    });
    try {
      final found = await ref.read(placeFinderProvider).searchAddresses(text);
      if (!mounted) return;
      setState(() {
        if (found.isEmpty) {
          _error = 'لا نتائج. جرّب اسم الحي أو المدينة.';
        } else {
          _results = found;
        }
      });
    } on Exception catch (error) {
      debugPrint('Address search failed: $error');
      if (!mounted) return;
      setState(() {
        _error = error is http.ClientException || error is TimeoutException
            ? 'البحث التفصيلي يحتاج إلى الإنترنت.'
            : 'تعذّر البحث. أعد المحاولة.';
      });
    } finally {
      if (mounted) setState(() => _searching = false);
    }
  }

  Future<void> _typeCoordinates() async {
    final point = await showDialog<(double, double)>(
      context: context,
      builder: (_) => const _CoordinatesDialog(),
    );
    if (point == null || !mounted) return;
    final place = await ref
        .read(placeFinderProvider)
        .fromCoordinates(point.$1, point.$2);
    if (mounted) await _save(place);
  }

  @override
  Widget build(BuildContext context) => Column(
    crossAxisAlignment: CrossAxisAlignment.stretch,
    children: [
      FilledButton.icon(
        onPressed: _locating ? null : _locate,
        icon: _locating
            ? const SizedBox.square(
                dimension: 18,
                child: CircularProgressIndicator(strokeWidth: 2),
              )
            : const SignIcon(Sign.locate),
        label: Text(_locating ? 'جارٍ تحديد موقعك' : 'حدّد موقعي الآن'),
      ),
      const SizedBox(height: 20),
      TextField(
        controller: _query,
        textInputAction: TextInputAction.search,
        onChanged: (text) => unawaited(_searchTowns(text)),
        onSubmitted: (_) => unawaited(_searchAddresses()),
        decoration: const InputDecoration(
          labelText: 'أو ابحث: مدينة، حي، شارع',
          prefixIcon: SignIcon(Sign.search),
        ),
      ),
      Row(
        children: [
          Expanded(
            child: TextButton(
              onPressed: _searching ? null : _searchAddresses,
              child: Text(_searching ? 'جارٍ البحث' : 'بحث تفصيلي'),
            ),
          ),
          Expanded(
            child: TextButton(
              onPressed: _typeCoordinates,
              child: const Text('إدخال الإحداثيات'),
            ),
          ),
        ],
      ),
      if (_error case final error?) ...[
        const SizedBox(height: 8),
        Text(
          error,
          textAlign: TextAlign.center,
          style: const TextStyle(color: AqimColors.alert, height: 1.6),
        ),
        if (_failure == LocateFailure.serviceOff)
          const TextButton(
            onPressed: Geolocator.openLocationSettings,
            child: Text('افتح إعدادات الموقع'),
          ),
        if (_failure == LocateFailure.deniedForever)
          const TextButton(
            onPressed: Geolocator.openAppSettings,
            child: Text('افتح إعدادات التطبيق'),
          ),
      ],
      for (final place in _results)
        ListTile(
          contentPadding: EdgeInsets.zero,
          leading: const SignIcon(Sign.place, color: AqimColors.muted),
          title: Text(place.name),
          onTap: () => unawaited(_save(place)),
        ),
      if (_results.isNotEmpty)
        const Muted('البيانات: GeoNames و© مساهمو OpenStreetMap'),
    ],
  );
}

class _CoordinatesDialog extends StatefulWidget {
  const _CoordinatesDialog();

  @override
  State<_CoordinatesDialog> createState() => _CoordinatesDialogState();
}

class _CoordinatesDialogState extends State<_CoordinatesDialog> {
  final _form = GlobalKey<FormState>();
  double _lat = 0;
  double _lon = 0;

  void _submit() {
    if (!(_form.currentState?.validate() ?? false)) return;
    _form.currentState?.save();
    Navigator.of(context).pop((_lat, _lon));
  }

  @override
  Widget build(BuildContext context) => AlertDialog(
    title: const Text('الإحداثيات'),
    content: Form(
      key: _form,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          _DegreesField(
            label: 'خط العرض',
            limit: 90,
            onSaved: (value) => _lat = value,
          ),
          const SizedBox(height: 12),
          _DegreesField(
            label: 'خط الطول',
            limit: 180,
            onSaved: (value) => _lon = value,
          ),
        ],
      ),
    ),
    actions: [
      TextButton(
        onPressed: () => Navigator.of(context).pop(),
        child: const Text('إلغاء'),
      ),
      TextButton(onPressed: _submit, child: const Text('حفظ العنوان')),
    ],
  );
}

class _DegreesField extends StatelessWidget {
  const _DegreesField({
    required this.label,
    required this.limit,
    required this.onSaved,
  });
  final String label;
  final int limit;
  final ValueChanged<double> onSaved;

  @override
  Widget build(BuildContext context) => TextFormField(
    textDirection: TextDirection.ltr,
    keyboardType: const TextInputType.numberWithOptions(
      decimal: true,
      signed: true,
    ),
    inputFormatters: [FilteringTextInputFormatter.allow(RegExp('[-0-9.]'))],
    decoration: InputDecoration(labelText: label),
    validator: (text) {
      final value = double.tryParse(text ?? '');
      return value == null || value.abs() > limit
          ? 'رقم بين -$limit و$limit'
          : null;
    },
    onSaved: (text) => onSaved(double.parse(text ?? '0')),
  );
}
