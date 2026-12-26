package com.aqim.aqim.day

import android.content.Context
import android.graphics.Canvas
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Typeface
import android.view.View

/** Sets one ayah in the mushaf's own script, right to left, in centred lines. */
class AyahView(
    context: Context,
    ayah: Ayah,
    sizePx: Float,
    private val ink: Int,
    private val red: Int,
) : View(context) {
    /** [blackPart] is the outline, at the drawn size, of a leading "and" on a red word. */
    private class Word(
        val glyph: String,
        val typeface: Typeface,
        val width: Float,
        val isRed: Boolean,
        val blackPart: Path?,
    )

    private val paint = Paint(Paint.ANTI_ALIAS_FLAG or Paint.SUBPIXEL_TEXT_FLAG).apply {
        textSize = sizePx
    }
    private val lineHeight = sizePx * 1.8f
    private val words = ayah.runs.flatMap { run ->
        run.words.map { it.toString() to run.typeface }
    }.mapIndexed { index, (glyph, typeface) ->
        paint.typeface = typeface
        val blackPart = ayah.red[index]?.let { part ->
            Path(part).apply { transform(Matrix().apply { setScale(sizePx, sizePx) }) }
        }
        Word(glyph, typeface, paint.measureText(glyph), index in ayah.red, blackPart)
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
                paint.color = if (word.isRed) red else ink
                canvas.drawText(word.glyph, x, baseline, paint)
                val part = word.blackPart ?: continue
                canvas.save()
                canvas.translate(x, baseline)
                canvas.clipPath(part)
                paint.color = ink
                canvas.drawText(word.glyph, 0f, 0f, paint)
                canvas.restore()
            }
        }
    }
}
