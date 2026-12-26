package com.aqim.aqim.day

import android.content.Context
import android.graphics.Path
import android.graphics.Typeface

/** A run of words in one of the mushaf's fonts; each character is a whole word. */
class GlyphRun(val typeface: Typeface, val words: String)

/** [red] holds the words printed in red, with the outline of a leading "and" that stays black. */
class Ayah(val surah: String, val number: Int, val runs: List<GlyphRun>, val red: Map<Int, Path?>)

/** Reads single ayahs from the files the Flutter mushaf uses. */
object Ayahs {
    const val COUNT = 6236
    private const val FOLDER = "flutter_assets/assets/quran"

    fun load(context: Context, index: Int): Ayah {
        require(index in 1..COUNT)
        val runs = line(context, "ayahs.txt", index).split('|').map { run ->
            val (font, words) = run.split(':', limit = 2)
            val file = "$FOLDER/fonts/qcf${font.padStart(2, '0')}.ttf"
            GlyphRun(Typeface.createFromAsset(context.assets, file), words)
        }
        val red = line(context, "red.txt", index).split(' ').filter { it.isNotEmpty() }.associate { word ->
            word.substringBefore(':').toInt() to word.substringAfter(':', "").takeIf { it.isNotEmpty() }?.let(::outline)
        }
        var left = index
        val surahs = context.assets.open("$FOLDER/surahs.txt").bufferedReader().readLines()
        for (surah in surahs) {
            val (name, count) = surah.split('|')
            if (left <= count.toInt()) return Ayah(name, left, runs, red)
            left -= count.toInt()
        }
        error("surahs.txt covers fewer than $COUNT ayahs")
    }

    private fun line(context: Context, file: String, index: Int): String =
        context.assets.open("$FOLDER/$file").bufferedReader().useLines { it.elementAtOrElse(index - 1) { "" } }

    /** Rings of "x,y,x,y" in thousandths of an em, y upwards; the path is in ems, y downwards. */
    private fun outline(rings: String): Path {
        val path = Path()
        for (ring in rings.split(';')) {
            val points = ring.split(',').map { it.toFloat() / 1000 }
            path.moveTo(points[0], -points[1])
            for (i in 2 until points.size step 2) path.lineTo(points[i], -points[i + 1])
            path.close()
        }
        return path
    }
}
