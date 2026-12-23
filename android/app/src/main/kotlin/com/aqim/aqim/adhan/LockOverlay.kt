package com.aqim.aqim.adhan

import android.content.Context
import android.content.pm.ActivityInfo
import android.graphics.PixelFormat
import android.hardware.display.DisplayManager
import android.media.AudioManager
import android.os.Build
import android.util.Log
import android.view.Display
import android.view.Gravity
import android.view.KeyEvent
import android.view.View
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.view.WindowManager
import android.widget.FrameLayout

/** The lock page as a window above every other app. */
class LockOverlay(service: Context) {
    // Window contexts keep metrics right on foldables and tablets.
    private val context: Context = if (Build.VERSION.SDK_INT >= 30) {
        val display = service.getSystemService(DisplayManager::class.java).getDisplay(Display.DEFAULT_DISPLAY)
        service.createDisplayContext(display)
            .createWindowContext(WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY, null)
    } else {
        service
    }
    private val windows = context.getSystemService(WindowManager::class.java)
    private var root: View? = null

    var view: LockView? = null
        private set

    @Suppress("DEPRECATION")
    private val params = WindowManager.LayoutParams(
        WindowManager.LayoutParams.MATCH_PARENT,
        WindowManager.LayoutParams.MATCH_PARENT,
        if (Build.VERSION.SDK_INT >= 26) {
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY
        } else {
            WindowManager.LayoutParams.TYPE_SYSTEM_ERROR
        },
        // Focusable on purpose: Back and the volume keys must reach this window.
        WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or
            WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS or
            WindowManager.LayoutParams.FLAG_FULLSCREEN or
            WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED,
        PixelFormat.OPAQUE,
    ).apply {
        gravity = Gravity.TOP or Gravity.START
        screenOrientation = ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED
        if (Build.VERSION.SDK_INT >= 28) {
            layoutInDisplayCutoutMode =
                WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
        }
        if (Build.VERSION.SDK_INT >= 30) fitInsetsTypes = 0
    }

    val hasFocus: Boolean get() = root?.hasWindowFocus() == true

    fun show() {
        if (root != null) return
        val page = LockView(context)
        val holder = KeyTrap(context).apply { addView(page) }
        try {
            windows.addView(holder, params)
        } catch (e: RuntimeException) {
            Log.e("Aqim", "Cannot show the overlay", e)
            return
        }
        root = holder
        view = page
        hideBars(holder)
    }

    fun hide() {
        val shown = root ?: return
        root = null
        view = null
        try {
            windows.removeViewImmediate(shown)
        } catch (e: IllegalArgumentException) {
            Log.w("Aqim", "Overlay was already gone", e)
        }
    }

    /** The screen stays on for the adhan, then may sleep; the page is still there on wake. */
    fun keepScreenOn(value: Boolean) {
        root?.keepScreenOn = value
    }

    private class KeyTrap(context: Context) : FrameLayout(context) {
        init {
            isFocusableInTouchMode = true
        }

        override fun onAttachedToWindow() {
            super.onAttachedToWindow()
            requestFocus()
        }

        override fun dispatchKeyEvent(event: KeyEvent): Boolean =
            handleLockKey(context, event) || super.dispatchKeyEvent(event)
    }
}

/** Swallows Back and points the volume keys at the adhan. */
internal fun handleLockKey(context: Context, event: KeyEvent): Boolean {
    val direction = when (event.keyCode) {
        KeyEvent.KEYCODE_BACK -> return true
        KeyEvent.KEYCODE_VOLUME_UP -> AudioManager.ADJUST_RAISE
        KeyEvent.KEYCODE_VOLUME_DOWN -> AudioManager.ADJUST_LOWER
        else -> return false
    }
    if (event.action == KeyEvent.ACTION_DOWN) {
        context.getSystemService(AudioManager::class.java)
            .adjustStreamVolume(AudioManager.STREAM_ALARM, direction, AudioManager.FLAG_SHOW_UI)
    }
    return true
}

@Suppress("DEPRECATION")
internal fun hideBars(view: View) {
    if (Build.VERSION.SDK_INT >= 30) {
        view.windowInsetsController?.let {
            it.systemBarsBehavior = WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            it.hide(WindowInsets.Type.systemBars())
        }
    } else {
        view.systemUiVisibility = View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY or
            View.SYSTEM_UI_FLAG_FULLSCREEN or View.SYSTEM_UI_FLAG_HIDE_NAVIGATION or
            View.SYSTEM_UI_FLAG_LAYOUT_STABLE
    }
}
