import 'dart:async';
import 'dart:io';

import 'package:aqim/data/downloads.dart';
import 'package:aqim/data/recital.dart';
import 'package:aqim/data/recitation.dart';

class FakePlayer implements RecitationPlayer {
  final heard = StreamController<Playback>.broadcast(sync: true);
  final broken = StreamController<Object>.broadcast(sync: true);
  List<Track> tracks = const [];
  final calls = <String>[];
  bool refuses = false;

  void at(
    int track,
    int milliseconds, {
    bool isOver = false,
    bool isPlaying = true,
  }) => heard.add((
    track: track,
    position: Duration(milliseconds: milliseconds),
    isPlaying: isPlaying,
    isWaiting: false,
    isOver: isOver,
  ));

  @override
  Future<void> open(List<Track> list, int index, Duration at) async {
    if (refuses) throw const SocketException('offline');
    tracks = list;
    calls.add('open $index ${at.inMilliseconds}');
  }

  @override
  Future<void> play() async => calls.add('play');
  @override
  Future<void> pause() async => calls.add('pause');
  @override
  Future<void> seek(int track, Duration at) async =>
      calls.add('seek $track ${at.inMilliseconds}');
  @override
  Future<void> stop() async => calls.add('stop');
  @override
  Stream<Playback> get playback => heard.stream;
  @override
  Stream<Object> get failures => broken.stream;
}

class FakeCourier implements Courier {
  final arrived = StreamController<int>.broadcast();
  final asked = <int>[];
  final cancelled = <int>[];
  int onTheWay = 0;

  @override
  Future<void> fetch(Reciter reciter, Iterable<int> surahs) async {
    asked.addAll(surahs);
    onTheWay = surahs.length;
  }

  @override
  Future<void> cancel(int reciter) async {
    cancelled.add(reciter);
    onTheWay = 0;
  }

  @override
  Future<int> pending(int reciter) async => onTheWay;
  @override
  Stream<int> get arrivals => arrived.stream;
}
