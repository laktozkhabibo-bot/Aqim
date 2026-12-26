import 'dart:async';

import 'package:aqim/core/icons.dart';
import 'package:aqim/core/theme.dart';
import 'package:aqim/core/widgets.dart';
import 'package:aqim/data/providers.dart';
import 'package:aqim/data/system.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

class PermitsScreen extends StatelessWidget {
  const PermitsScreen({super.key});

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('الأذونات')),
    body: const PageBody(children: [PermitList()]),
  );
}

/// Each permit with its state; re-checked whenever the user comes back.
class PermitList extends ConsumerStatefulWidget {
  const PermitList({super.key});

  @override
  ConsumerState<PermitList> createState() => _PermitListState();
}

class _PermitListState extends ConsumerState<PermitList> {
  late final AppLifecycleListener _lifecycle = AppLifecycleListener(
    onResume: () => ref.invalidate(permitsProvider),
  );

  @override
  void initState() {
    super.initState();
    _lifecycle;
  }

  @override
  void dispose() {
    _lifecycle.dispose();
    super.dispose();
  }

  void _request(String name) =>
      unawaited(ref.read(systemProvider).request(name));

  @override
  Widget build(BuildContext context) {
    final status = ref.watch(permitsProvider).value;
    if (status == null) return const SizedBox(height: 200);
    final advice = _makerAdvice(status.maker);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final permit in Permit.values)
          _PermitRow(
            permit: permit,
            granted: status.granted.contains(permit),
            onRequest: () => _request(permit.name),
          ),
        if (!status.granted.contains(Permit.overlay)) ...[
          const SizedBox(height: 16),
          _RestrictedHelp(onOpenApp: () => _request('app')),
        ],
        if (advice != null) ...[
          const SizedBox(height: 16),
          Panel(
            onTap: () => _request('app'),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'خطوة تخص هاتفك',
                  style: TextStyle(
                    color: AqimColors.dawn,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                const SizedBox(height: 6),
                Text(advice, style: const TextStyle(height: 1.8)),
                const SizedBox(height: 8),
                const Text(
                  'افتح إعدادات التطبيق',
                  style: TextStyle(color: AqimColors.dawn),
                ),
              ],
            ),
          ),
        ],
      ],
    );
  }
}

/// Android blocks this permit for apps installed outside a store until the
/// user allows it from the app's own page.
class _RestrictedHelp extends StatelessWidget {
  const _RestrictedHelp({required this.onOpenApp});
  final VoidCallback onOpenApp;

  @override
  Widget build(BuildContext context) => Panel(
    onTap: onOpenApp,
    child: const Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'إن قال هاتفك «إعداد مقيّد»',
          style: TextStyle(color: AqimColors.dawn, fontWeight: FontWeight.w600),
        ),
        SizedBox(height: 6),
        Text(
          '1. افتح صفحة أقم من هنا.\n'
          '2. اضغط النقاط الثلاث أعلى الصفحة.\n'
          '3. اختر «السماح بالإعدادات المقيّدة».\n'
          '4. عُد وفعّل «الظهور فوق التطبيقات».',
          style: TextStyle(height: 1.8),
        ),
        SizedBox(height: 8),
        Text('افتح صفحة أقم', style: TextStyle(color: AqimColors.dawn)),
      ],
    ),
  );
}

/// These makers stop background alarms unless told otherwise.
String? _makerAdvice(String maker) => switch (maker) {
  'xiaomi' || 'redmi' || 'poco' =>
    'فعّل «التشغيل التلقائي»، ثم من «أذونات أخرى» اسمح بـ«العرض على شاشة '
        'القفل» و«فتح نوافذ جديدة أثناء العمل في الخلفية».',
  'huawei' || 'honor' =>
    'من «تشغيل التطبيقات» اجعل إدارة أقم يدوية، وفعّل الخيارات الثلاثة.',
  'oppo' ||
  'realme' ||
  'oneplus' => 'فعّل «التشغيل التلقائي» واسمح للتطبيق بالعمل في الخلفية.',
  'vivo' || 'iqoo' =>
    'فعّل «التشغيل التلقائي»، واسمح بالظهور على شاشة القفل وباستهلاك '
        'الطاقة في الخلفية.',
  'samsung' =>
    'من «البطارية» اختر «غير مقيَّد»، وتأكد أن أقم ليس ضمن التطبيقات النائمة.',
  'infinix' ||
  'tecno' ||
  'itel' ||
  'transsion' => 'فعّل «التشغيل التلقائي» للتطبيق من مدير الهاتف.',
  _ => null,
};

class _PermitRow extends StatelessWidget {
  const _PermitRow({
    required this.permit,
    required this.granted,
    required this.onRequest,
  });
  final Permit permit;
  final bool granted;
  final VoidCallback onRequest;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.symmetric(vertical: 10),
    child: Row(
      children: [
        SignIcon(
          granted ? Sign.done : Sign.empty,
          color: granted ? AqimColors.dawn : AqimColors.muted,
          semanticLabel: granted ? 'مفعّل' : 'غير مفعّل',
        ),
        const SizedBox(width: 14),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                permit.label,
                style: const TextStyle(fontWeight: FontWeight.w600),
              ),
              Muted(permit.reason),
            ],
          ),
        ),
        if (!granted)
          TextButton(onPressed: onRequest, child: const Text('تفعيل')),
      ],
    ),
  );
}
