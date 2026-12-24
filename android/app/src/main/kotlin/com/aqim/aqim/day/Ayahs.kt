package com.aqim.aqim.day

import android.content.Context
import android.graphics.Typeface

/** A run of words in one of the mushaf's fonts; each character is a whole word. */
class GlyphRun(val typeface: Typeface, val words: String)

class Ayah(val surah: String, val number: Int, val runs: List<GlyphRun>)

/** Reads single ayahs from the files the Flutter mushaf uses. */
object Ayahs {
    const val COUNT = 6236
    private const val FOLDER = "flutter_assets/assets/quran"

    fun load(context: Context, index: Int): Ayah {
        require(index in 1..COUNT)
        val line = context.assets.open("$FOLDER/ayahs.txt").bufferedReader().useLines { it.elementAt(index - 1) }
        val runs = line.split('|').map { run ->
            val (font, words) = run.split(':', limit = 2)
            val file = "$FOLDER/fonts/qcf${font.padStart(2, '0')}.ttf"
            GlyphRun(Typeface.createFromAsset(context.assets, file), words)
        }
        var left = index
        val surahs = context.assets.open("$FOLDER/surahs.txt").bufferedReader().readLines()
        for (surah in surahs) {
            val (name, count) = surah.split('|')
            if (left <= count.toInt()) return Ayah(name, left, runs)
            left -= count.toInt()
        }
        error("surahs.txt covers fewer than $COUNT ayahs")
    }
}
