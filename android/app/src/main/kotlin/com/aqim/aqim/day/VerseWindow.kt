package com.aqim.aqim.day

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.hardware.display.DisplayManager
import android.os.Build
import android.util.Log
import android.util.TypedValue
import android.view.Display
import android.view.Gravity
import android.view.KeyEvent
import android.view.View
import android.view.ViewGroup.LayoutParams.MATCH_PARENT
import android.view.ViewGroup.LayoutParams.WRAP_CONTENT
import android.view.WindowManager
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import com.aqim.aqim.MainActivity
import java.io.IOException

/** What an overlay window needs on this version of Android. */
internal fun overlayContext(service: Context): Context = if (Build.VERSION.SDK_INT >= 30) {
    val display = service.getSystemService(DisplayManager::class.java).getDisplay(Display.DEFAULT_DISPLAY)
    service.createDisplayContext(display)
        .createWindowContext(WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY, null)
} else {
    service
}

@Suppress("DEPRECATION")
internal val overlayType: Int = if (Build.VERSION.SDK_INT >= 26) {
    WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
} else {
    WindowManager.LayoutParams.TYPE_SYSTEM_ERROR
}

/**
 * One ayah on a sheet of white paper, over whatever was open, until it is closed.
 * Given an [Activity] it stays inside the app, which needs no permission.
 */
class VerseWindow(owner: Context) {
    private val context: Context = if (owner is Activity) owner else overlayContext(owner)
    private val windows = context.getSystemService(WindowManager::class.java)
    private val interfaceFont = Typeface.createFromAsset(
        context.assets, "flutter_assets/assets/fonts/Alexandria-600.ttf",
    )
    private var root: View? = null
    val isShown: Boolean get() = root != null

    private val params = WindowManager.LayoutParams(
        MATCH_PARENT,
        MATCH_PARENT,
        if (owner is Activity) WindowManager.LayoutParams.TYPE_APPLICATION else overlayType,
        WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or
            WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED,
        PixelFormat.TRANSLUCENT,
    )

    fun show(index: Int): Boolean {
        close()
        val page = try {
            build(index)
        } catch (e: IOException) {
            Log.e("Aqim", "Cannot read ayah $index", e)
            return false
        }
        return try {
            windows.addView(page, params)
            root = page
            true
        } catch (e: RuntimeException) {
            Log.e("Aqim", "Cannot show the ayah", e)
            false
        }
    }

    fun close() {
        val shown = root ?: return
        root = null
        try {
            windows.removeViewImmediate(shown)
        } catch (e: IllegalArgumentException) {
            Log.w("Aqim", "The ayah was already gone", e)
        }
    }

    private fun build(index: Int): View {
        val ayah = Ayahs.load(context, index)
        val sheet = LinearLayout(context).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            layoutDirection = View.LAYOUT_DIRECTION_RTL
            setPadding(dp(22), dp(20), dp(22), dp(16))
            background = GradientDrawable().apply {
                setColor(PAPER)
                cornerRadius = dp(22).toFloat()
            }
        }
        sheet.addView(label("سورة ${ayah.surah}، الآية ${ayah.number}", 15f, GOLD_INK))
        val scroll = ScrollView(context).apply {
            isVerticalFadingEdgeEnabled = true
            setFadingEdgeLength(dp(24))
            addView(AyahView(context, ayah, dp(29).toFloat(), INK, RED))
        }
        // Wraps short ayahs; the weight lets only this part shrink, and scroll, when one is long.
        sheet.addView(scroll, LinearLayout.LayoutParams(MATCH_PARENT, WRAP_CONTENT, 1f).margins(top = 10, bottom = 10))
        sheet.addView(label("$index من ${Ayahs.COUNT}", 12f, FAINT))
        sheet.addView(
            button("إغلاق", Color.WHITE, BRAND) { close() },
            LinearLayout.LayoutParams(MATCH_PARENT, dp(52)).margins(top = 12),
        )
        sheet.addView(
            button("افتحها في المصحف", GOLD_INK, Color.TRANSPARENT) { open(index) },
            LinearLayout.LayoutParams(MATCH_PARENT, dp(48)),
        )
        return Frame(context, ::close).apply {
            setBackgroundColor(SCRIM)
            val width = minOf(resources.displayMetrics.widthPixels - dp(32), dp(560))
            addView(sheet, FrameLayout.LayoutParams(width, WRAP_CONTENT, Gravity.CENTER))
        }
    }

    private fun open(index: Int) {
        close()
        context.startActivity(
            Intent(context, MainActivity::class.java)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
                .putExtra(MainActivity.EXTRA_AYAH, index),
        )
    }

    private fun label(value: String, size: Float, ink: Int) = TextView(context).apply {
        text = value
        typeface = interfaceFont
        setTextSize(TypedValue.COMPLEX_UNIT_SP, size)
        setTextColor(ink)
        gravity = Gravity.CENTER
    }

    private fun button(value: String, ink: Int, fill: Int, action: () -> Unit) = label(value, 16f, ink).apply {
        background = GradientDrawable().apply {
            setColor(fill)
            cornerRadius = dp(14).toFloat()
        }
        isClickable = true
        isFocusable = true
        setOnClickListener { action() }
    }

    private fun LinearLayout.LayoutParams.margins(top: Int = 0, bottom: Int = 0) = apply {
        topMargin = dp(top)
        bottomMargin = dp(bottom)
    }

    private fun dp(value: Int): Int = (value * context.resources.displayMetrics.density).toInt()

    /** Keeps the sheet inside the bars, and lets Back close it. */
    private class Frame(context: Context, private val onBack: () -> Unit) : FrameLayout(context) {
        init {
            val margin = (24 * resources.displayMetrics.density).toInt()
            setPadding(0, margin * 2, 0, margin * 2)
        }

        override fun dispatchKeyEvent(event: KeyEvent): Boolean {
            if (event.keyCode != KeyEvent.KEYCODE_BACK) return super.dispatchKeyEvent(event)
            if (event.action == KeyEvent.ACTION_UP) onBack()
            return true
        }
    }

    private companion object {
        val PAPER = Color.WHITE
        val INK = Color.rgb(34, 56, 67)
        val RED = Color.rgb(208, 32, 42)
        val GOLD_INK = Color.rgb(132, 94, 30)
        val FAINT = Color.rgb(91, 111, 121)
        val BRAND = Color.rgb(34, 56, 67)
        val SCRIM = Color.argb(200, 16, 26, 32)
    }
}
