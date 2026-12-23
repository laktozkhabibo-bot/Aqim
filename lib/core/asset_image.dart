import 'dart:ui' as ui;

import 'package:flutter/services.dart';

/// Decodes a bundled picture for use on a canvas. The caller disposes it.
Future<ui.Image> decodeAsset(String asset) async {
  final bytes = await rootBundle.load(asset);
  final codec = await ui.instantiateImageCodec(bytes.buffer.asUint8List());
  final frame = await codec.getNextFrame();
  codec.dispose();
  return frame.image;
}
