package com.aqim.aqim.day

import android.content.Context
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Handler
import android.os.Looper
import android.util.Log
import android.util.TypedValue
import android.view.Gravity
import android.view.View
import android.view.ViewGroup.LayoutParams.WRAP_CONTENT
import android.view.WindowManager
import android.view.animation.AccelerateInterpolator
import android.view.animation.DecelerateInterpolator
import android.widget.FrameLayout
import android.widget.TextView
import com.aqim.aqim.adhan.AlarmStore

/** The short dhikr, one a line, each followed by "|" and the hadith it comes from. */
object Adhkar {
    fun load(context: Context): List<String> =
        context.assets.open("flutter_assets/assets/data/adhkar.txt").bufferedReader().useLines { lines ->
            lines.map { it.substringBefore('|') }.filter { it.isNotEmpty() }.toList()
        }
}

/** A dhikr that slides in at the top right, stays a few seconds, and leaves; a tap sends it off. */
class DhikrBubble(service: Context) {
    private val context = overlayContext(service)
    private val windows = context.getSystemService(WindowManager::class.java)
    private val main = Handler(Looper.getMainLooper())
    private var root: FrameLayout? = null

    fun show(text: String) {
        close()
        val pill = pill(text)
        val frame = FrameLayout(context).apply {
            setPadding(0, 0, dp(10), dp(8))
            addView(pill)
        }
        // Touches outside the pill go to whatever is under it.
        val params = WindowManager.LayoutParams(
            WRAP_CONTENT,
            WRAP_CONTENT,
            overlayType,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or
                WindowManager.LayoutParams.FLAG_NOT_TOUCH_MODAL or
                WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN,
            PixelFormat.TRANSLUCENT,
        ).apply {
            @Suppress("RtlHardcoded")
            gravity = Gravity.TOP or Gravity.RIGHT
            y = statusBar() + dp(10)
        }
        try {
            windows.addView(frame, params)
        } catch (e: RuntimeException) {
            Log.e("Aqim", "Cannot show the dhikr", e)
            return
        }
        root = frame
        pill.setOnClickListener { leave() }
        pill.alpha = 0f
        pill.post {
            pill.translationX = pill.width + dp(20).toFloat()
            pill.alpha = 1f
            pill.animate().translationX(0f).setDuration(420).setInterpolator(DecelerateInterpolator(2f)).start()
        }
        main.postDelayed(::leave, STAYS_MILLIS + text.length * MILLIS_A_LETTER)
    }

    private fun leave() {
        main.removeCallbacksAndMessages(null)
        val frame = root ?: return
        val pill = frame.getChildAt(0)
        pill.setOnClickListener(null)
        pill.animate()
            .translationX(pill.width + dp(20).toFloat())
            .setDuration(260)
            .setInterpolator(AccelerateInterpolator())
            .withEndAction { if (root === frame) close() }
            .start()
    }

    fun close() {
        main.removeCallbacksAndMessages(null)
        val shown = root ?: return
        root = null
        try {
            windows.removeViewImmediate(shown)
        } catch (e: IllegalArgumentException) {
            Log.w("Aqim", "The dhikr was already gone", e)
        }
    }

    private fun pill(value: String) = TextView(context).apply {
        text = value
        textDirection = View.TEXT_DIRECTION_RTL
        includeFontPadding = false
        typeface = Typeface.createFromAsset(context.assets, "flutter_assets/assets/fonts/Amiri-700.ttf")
        setTextSize(TypedValue.COMPLEX_UNIT_SP, 19f)
        val isDark = AlarmStore(context).isDark
        setTextColor(if (isDark) Color.rgb(231, 236, 239) else Color.rgb(34, 56, 67))
        gravity = Gravity.CENTER
        maxWidth = (resources.displayMetrics.widthPixels * 0.78f).toInt()
        setPadding(dp(18), dp(8), dp(18), dp(10))
        background = GradientDrawable().apply {
            setColor(if (isDark) Color.rgb(20, 34, 42) else Color.rgb(248, 250, 251))
            setStroke(dp(1), if (isDark) Color.rgb(232, 178, 106) else Color.rgb(167, 116, 47))
            cornerRadius = dp(20).toFloat()
        }
    }

    private fun statusBar(): Int {
        val id = context.resources.getIdentifier("status_bar_height", "dimen", "android")
        return if (id > 0) context.resources.getDimensionPixelSize(id) else dp(24)
    }

    private fun dp(value: Int): Int = (value * context.resources.displayMetrics.density).toInt()

    private companion object {
        const val STAYS_MILLIS = 4_000L
        const val MILLIS_A_LETTER = 30L
    }
}
