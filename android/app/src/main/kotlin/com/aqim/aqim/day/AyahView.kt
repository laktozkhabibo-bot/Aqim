package com.aqim.aqim.day

import android.content.Context
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Typeface
import android.view.View

/** Sets one ayah in the mushaf's own script, right to left, in centred lines. */
class AyahView(context: Context, private val ayah: Ayah, sizePx: Float, ink: Int) : View(context) {
    private class Word(val glyph: String, val typeface: Typeface, val width: Float)

    private val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.SUBPIXEL_TEXT_FLAG).apply {
        textSize = sizePx
        color = ink
    }
    private val lineHeight = sizePx * 1.8f
    private val words = ayah.runs.flatMap { run ->
        paint.typeface = run.typeface
        run.words.map { Word(it.toString(), run.typeface, paint.measureText(it.toString())) }
    }
    private var lines: List<List<Word>> = emptyList()

    override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
        val width = MeasureSpec.getSize(widthMeasureSpec)
        lines = wrap(width.toFloat())
        setMeasuredDimension(width, (lines.size * lineHeight).toInt())
    }

    private fun wrap(width: Float): List<List<Word>> {
        val wrapped = mutableListOf(mutableListOf<Word>())
        var used = 0f
        for (word in words) {
            if (used + word.width > width && wrapped.last().isNotEmpty()) {
                wrapped.add(mutableListOf())
                used = 0f
            }
            wrapped.last().add(word)
            used += word.width
        }
        // The ayah number never stands alone on a line.
        if (wrapped.size > 1 && wrapped.last().size == 1 && wrapped[wrapped.size - 2].size > 1) {
            wrapped.last().add(0, wrapped[wrapped.size - 2].removeAt(wrapped[wrapped.size - 2].lastIndex))
        }
        return wrapped
    }

    override fun onDraw(canvas: Canvas) {
        lines.forEachIndexed { row, line ->
            var x = (width + line.sumOf { it.width.toDouble() }.toFloat()) / 2
            val baseline = row * lineHeight + lineHeight * 0.66f
            for (word in line) {
                x -= word.width
                paint.typeface = word.typeface
                canvas.drawText(word.glyph, x, baseline, paint)
            }
        }
    }
}
