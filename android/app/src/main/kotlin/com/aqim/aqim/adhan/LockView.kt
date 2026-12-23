package com.aqim.aqim.adhan

import android.annotation.SuppressLint
import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.content.res.Configuration
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.Typeface
import android.os.SystemClock
import android.util.Log
import android.util.TypedValue
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import java.util.Calendar
import java.util.Locale
import kotlin.math.ceil
import kotlin.math.min

private const val INK = 0xFF223843.toInt()
private const val PAPER = 0xFFE7ECEF.toInt()
private const val MUTED = 0xFF9FB1BA.toInt()
private const val TRACK = 0xFF35505D.toInt()
private const val DAWN = 0xFFE8B26A.toInt()
private const val PHRASE_MILLIS = 12_000L
private const val HOLD_MILLIS = 10_000L

/** The full-screen page: prayer name, call, countdown ring, and a rotating reminder. */
class LockView(context: Context) : FrameLayout(context) {
    private val session = AdhanService.current ?: Session(0, 0, 1, isTest = true)
    private val total = (session.endAt - session.startAt).coerceAtLeast(1)
    private val bold = font("Alexandria-700.ttf")
    private val body = font("Alexandria-400.ttf")
    private val scripture = font("Amiri-700.ttf")

    private val ring = RingView(context, bold)
    private val phrase = label(24f, PAPER, bold)
    private val source = label(13f, DAWN, body)
    private val exit = label(13f, MUTED, body)
    private var holdStart = 0L
    private var phraseIndex = -1

    init {
        setBackgroundColor(INK)
        layoutDirection = LAYOUT_DIRECTION_RTL
        isClickable = true
        arrange()
    }

    private fun font(file: String): Typeface =
        Typeface.createFromAsset(context.assets, "flutter_assets/assets/fonts/$file")

    /** Rebuilds the layout, side by side when the window is wider than tall. */
    private fun arrange() {
        removeAllViews()
        listOf(ring, phrase, source, exit).forEach { (it.parent as? LinearLayout)?.removeView(it) }
        val wide = resources.configuration.orientation == Configuration.ORIENTATION_LANDSCAPE
        val large = resources.configuration.smallestScreenWidthDp >= 600
        phrase.setTextSize(TypedValue.COMPLEX_UNIT_DIP, if (large) 32f else 24f)
        val heading = column().apply {
            addView(label(if (large) 60f else 46f, PAPER, bold).apply { text = prayerTitle() })
            addView(label(if (large) 24f else 19f, DAWN, body).apply {
                text = "حي على الصلاة، حي على الفلاح"
            })
        }
        val reminder = column().apply {
            gravity = Gravity.CENTER
            addView(phrase)
            addView(source)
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
                addView(footer(), LinearLayout.LayoutParams(MATCH, WRAP))
            }
            content.addView(side, LinearLayout.LayoutParams(0, MATCH, 1f))
        } else {
            content.addView(heading, LinearLayout.LayoutParams(MATCH, WRAP))
            content.addView(ring, LinearLayout.LayoutParams(MATCH, 0, 5f))
            content.addView(reminder, LinearLayout.LayoutParams(MATCH, 0, 3f))
            content.addView(footer(), LinearLayout.LayoutParams(MATCH, WRAP))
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

    private fun footer(): View = LinearLayout(context).apply {
        gravity = Gravity.CENTER
        addView(footerButton(label(13f, PAPER, body).apply { text = "مكالمة طوارئ" }) { openDialer() })
        addView(footerButton(exit) { }, LinearLayout.LayoutParams(0, WRAP, 1f))
        exit.text = EXIT_HINT
        attachHold(exit)
    }

    private fun footerButton(view: TextView, onClick: () -> Unit): TextView {
        view.minHeight = dp(48)
        view.gravity = Gravity.CENTER
        view.setPadding(dp(16), 0, dp(16), 0)
        view.setOnClickListener { onClick() }
        return view
    }

    @SuppressLint("ClickableViewAccessibility")
    private fun attachHold(view: View) = view.setOnTouchListener { _, event ->
        when (event.actionMasked) {
            MotionEvent.ACTION_DOWN -> {
                holdStart = SystemClock.elapsedRealtime()
                view.post(holdTick)
            }
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> cancelHold()
        }
        true
    }

    private val holdTick = object : Runnable {
        override fun run() {
            if (holdStart == 0L) return
            val left = HOLD_MILLIS - (SystemClock.elapsedRealtime() - holdStart)
            if (left <= 0) {
                cancelHold()
                AdhanService.dismiss()
                return
            }
            exit.text = "واصل الضغط: ${ceil(left / 1000.0).toInt()}"
            postDelayed(this, 200)
        }
    }

    private fun cancelHold() {
        holdStart = 0
        exit.text = EXIT_HINT
    }

    private fun openDialer() {
        AdhanService.stepAsideForEmergency()
        val attempts = listOf("com.android.phone.EmergencyDialer.DIAL", Intent.ACTION_DIAL)
        for (action in attempts) {
            try {
                context.startActivity(Intent(action).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
                return
            } catch (e: ActivityNotFoundException) {
                Log.i("Aqim", "No handler for $action", e)
            } catch (e: SecurityException) {
                Log.i("Aqim", "$action is not open to apps", e)
            }
        }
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
        source.text = next.source ?: ""
        phrase.alpha = 0f
        phrase.animate().alpha(1f).setDuration(600).start()
    }

    private fun column() = LinearLayout(context).apply { orientation = LinearLayout.VERTICAL }

    private fun label(size: Float, color: Int, face: Typeface) = TextView(context).apply {
        setTextSize(TypedValue.COMPLEX_UNIT_DIP, size)
        setTextColor(color)
        typeface = face
        gravity = Gravity.CENTER
        textDirection = TEXT_DIRECTION_RTL
        layoutParams = LinearLayout.LayoutParams(
            if (size == 13f) WRAP else MATCH, WRAP,
        ).apply { gravity = Gravity.CENTER_HORIZONTAL }
    }

    private fun dp(value: Int) = (value * resources.displayMetrics.density).toInt()

    private companion object {
        const val MATCH = LayoutParams.MATCH_PARENT
        const val WRAP = LayoutParams.WRAP_CONTENT
        const val EXIT_HINT = "للخروج: اضغط 10 ثوانٍ"
    }
}

private class RingView(context: Context, face: Typeface) : View(context) {
    private val density = resources.displayMetrics.density
    private val stroke = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
        strokeCap = Paint.Cap.ROUND
        strokeWidth = 10 * density
    }
    private val digits = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = PAPER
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
        stroke.color = TRACK
        canvas.drawOval(box, stroke)
        stroke.color = DAWN
        canvas.drawArc(box, -90f, -360f * fraction, false, stroke)
        digits.textSize = radius * 0.52f
        canvas.drawText(text, x, y - (digits.ascent() + digits.descent()) / 2, digits)
    }
}
