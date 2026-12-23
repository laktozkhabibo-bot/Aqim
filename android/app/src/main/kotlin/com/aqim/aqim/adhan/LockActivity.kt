package com.aqim.aqim.adhan

import android.app.Activity
import android.media.AudioManager
import android.os.Build
import android.os.Bundle
import android.view.KeyEvent
import android.view.WindowManager

/** The lock page above the keyguard. The service drives it and closes it. */
class LockActivity : Activity() {
    private val close: () -> Unit = { finishAndRemoveTask() }

    @Suppress("DEPRECATION")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        if (AdhanService.current == null) {
            finishAndRemoveTask()
            return
        }
        if (Build.VERSION.SDK_INT >= 27) {
            setShowWhenLocked(true)
            setTurnScreenOn(true)
        } else {
            window.addFlags(
                WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED or
                    WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON,
            )
        }
        volumeControlStream = AudioManager.STREAM_ALARM
        val view = LockView(this)
        view.keepScreenOn = true
        setContentView(view)
        AdhanService.lockView = view
        AdhanService.onEnd = close
        if (Build.VERSION.SDK_INT >= 33) {
            onBackInvokedDispatcher.registerOnBackInvokedCallback(1_000_000) { }
        }
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        AdhanService.activityInFront = hasFocus
        if (hasFocus) hideBars(window.decorView)
    }

    override fun dispatchKeyEvent(event: KeyEvent): Boolean =
        handleLockKey(this, event) || super.dispatchKeyEvent(event)

    override fun onDestroy() {
        if (AdhanService.onEnd === close) {
            AdhanService.onEnd = null
            AdhanService.lockView = null
            AdhanService.activityInFront = false
        }
        super.onDestroy()
    }
}
