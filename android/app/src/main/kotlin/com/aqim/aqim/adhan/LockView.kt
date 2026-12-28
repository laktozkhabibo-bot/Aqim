package com.aqim.aqim.adhan

import android.content.Context
import android.content.res.Configuration
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.Typeface
import android.text.Layout
import android.util.TypedValue
import android.view.Gravity
import android.view.View
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import java.util.Calendar
import java.util.Locale
import kotlin.math.ceil
import kotlin.math.min

/** The app's colours, dark or light as chosen in its settings. */
private class Tints(isDark: Boolean) {
    val ink = (if (isDark) 0xFF223843 else 0xFFE7ECEF).toInt()
    val paper = (if (isDark) 0xFFE7ECEF else 0xFF223843).toInt()
    val track = (if (isDark) 0xFF35505D else 0xFFCBD6DC).toInt()
    val dawn = (if (isDark) 0xFFE8B26A else 0xFF8A5510).toInt()
}

private const val PHRASE_MILLIS = 12_000L

/**
 * The full-screen page: prayer name, call, countdown ring, and a rotating
 * reminder. By design it offers no way out before the time is up.
 */
class LockView(context: Context) : FrameLayout(context) {
    private val session = AdhanService.current ?: Session(0, 0, 1, isTest = true, hasPage = true)
    private val total = (session.endAt - session.startAt).coerceAtLeast(1)
    private val bold = font("Alexandria-700.ttf")
    private val body = font("Alexandria-400.ttf")
    private val scripture = font("Amiri-700.ttf")

    private val tints = Tints(AlarmStore(context).isDark)
    private val ring = RingView(context, bold, tints)
    private val phrase = label(24f, tints.paper, bold)
    private val source = label(13f, tints.dawn, body)
    private var phraseIndex = -1
    private var phraseSize = 24f

    init {
        setBackgroundColor(tints.ink)
        layoutDirection = LAYOUT_DIRECTION_RTL
        isClickable = true
        arrange()
    }

    private fun font(file: String): Typeface =
        Typeface.createFromAsset(context.assets, "flutter_assets/assets/fonts/$file")

    /** Rebuilds the layout, side by side when the window is wider than tall. */
    private fun arrange() {
        removeAllViews()
        listOf(ring, phrase, source).forEach { (it.parent as? LinearLayout)?.removeView(it) }
        val wide = resources.configuration.orientation == Configuration.ORIENTATION_LANDSCAPE
        val large = resources.configuration.smallestScreenWidthDp >= 600
        phraseSize = if (large) 32f else 24f
        fitPhrase()
        val heading = column().apply {
            addView(label(if (large) 60f else 46f, tints.paper, bold).apply { text = prayerTitle() })
            addView(label(if (large) 24f else 19f, tints.dawn, body).apply {
                text = "حي على الصلاة، حي على الفلاح"
            })
        }
        val reminder = column().apply {
            gravity = Gravity.CENTER
            addView(phrase)
            addView(source)
            source.setPadding(0, dp(10), 0, 0)
        }
        val content = LinearLayout(context).apply {
            orientation = if (wide) LinearLayout.HORIZONTAL else LinearLayout.VERTICAL
        }
        if (wide) {
            content.addView(ring, LinearLayout.LayoutParams(0, MATCH, 1f))
            val side = column().apply {
                gravity = Gravity.CENTER
                addView(heading, LinearLayout.LayoutParams(MATCH, WRAP))
                addView(reminder, LinearLayout.LayoutParams(MATCH, 0, 1f))
            }
            content.addView(side, LinearLayout.LayoutParams(0, MATCH, 1f))
        } else {
            content.addView(heading, LinearLayout.LayoutParams(MATCH, WRAP))
            content.addView(ring, LinearLayout.LayoutParams(MATCH, 0, 5f))
            content.addView(reminder, LinearLayout.LayoutParams(MATCH, 0, 3f))
        }
        content.setPadding(dp(24), dp(if (wide) 28 else 64), dp(24), dp(28))
        addView(content, LayoutParams(MATCH, MATCH))
    }

    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        arrange()
    }

    private fun prayerTitle(): String {
        val friday = Calendar.getInstance().get(Calendar.DAY_OF_WEEK) == Calendar.FRIDAY
        val name = if (session.prayer == 1 && friday) "الجمعة" else PRAYER_NAMES[session.prayer]
        return "صلاة $name"
    }

    fun render(leftMillis: Long) {
        ring.update(leftMillis, total)
        // Start on a different line each prayer, then step through the list.
        val step = (total - leftMillis).coerceAtLeast(0) / PHRASE_MILLIS
        val index = ((session.startAt / 60_000 + step) % PHRASES.size).toInt()
        if (index == phraseIndex) return
        phraseIndex = index
        val next = PHRASES[index]
        phrase.typeface = if (next.source == null) bold else scripture
        phrase.text = next.text
        fitPhrase()
        source.text = next.source ?: ""
        phrase.alpha = 0f
        phrase.animate().alpha(1f).setDuration(600).start()
    }

    /**
     * Marks above and below the letters must never meet the next line, so both
     * faces get extra air, and long verses a slightly smaller size.
     */
    private fun fitPhrase() {
        val isScripture = phrase.typeface === scripture
        val isLong = phrase.text.length > LONG_PHRASE
        val size = if (isLong) phraseSize * 0.88f else phraseSize
        phrase.setTextSize(TypedValue.COMPLEX_UNIT_DIP, size)
        val air = size * (if (isScripture) 0.45f else 0.7f) * resources.displayMetrics.density
        phrase.setLineSpacing(air, 1f)
    }

    private fun column() = LinearLayout(context).apply { orientation = LinearLayout.VERTICAL }

    private fun label(size: Float, color: Int, face: Typeface) = TextView(context).apply {
        setTextSize(TypedValue.COMPLEX_UNIT_DIP, size)
        setTextColor(color)
        typeface = face
        gravity = Gravity.CENTER
        textDirection = TEXT_DIRECTION_RTL
        // Even lines, never one stray word on the second.
        breakStrategy = Layout.BREAK_STRATEGY_BALANCED
        layoutParams = LinearLayout.LayoutParams(
            if (size == 13f) WRAP else MATCH, WRAP,
        ).apply { gravity = Gravity.CENTER_HORIZONTAL }
    }

    private fun dp(value: Int) = (value * resources.displayMetrics.density).toInt()

    private companion object {
        const val MATCH = LayoutParams.MATCH_PARENT
        const val WRAP = LayoutParams.WRAP_CONTENT
        const val LONG_PHRASE = 60
    }
}

private class RingView(context: Context, face: Typeface, private val tints: Tints) : View(context) {
    private val density = resources.displayMetrics.density
    private val stroke = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
        strokeCap = Paint.Cap.ROUND
        strokeWidth = 10 * density
    }
    private val digits = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = tints.paper
        typeface = face
        textAlign = Paint.Align.CENTER
    }
    private val box = RectF()
    private var fraction = 1f
    private var text = ""

    fun update(leftMillis: Long, totalMillis: Long) {
        fraction = (leftMillis.toFloat() / totalMillis).coerceIn(0f, 1f)
        val seconds = ceil(leftMillis / 1000.0).toLong()
        text = String.format(Locale.US, "%02d:%02d", seconds / 60, seconds % 60)
        contentDescription = "متبقٍ $text"
        invalidate()
    }

    override fun onDraw(canvas: Canvas) {
        val radius = min(min(width, height) / 2f - 24 * density, 190 * density)
        val x = width / 2f
        val y = height / 2f
        box.set(x - radius, y - radius, x + radius, y + radius)
        stroke.color = tints.track
        canvas.drawOval(box, stroke)
        stroke.color = tints.dawn
        canvas.drawArc(box, -90f, -360f * fraction, false, stroke)
        digits.textSize = radius * 0.52f
        canvas.drawText(text, x, y - (digits.ascent() + digits.descent()) / 2, digits)
    }
}
