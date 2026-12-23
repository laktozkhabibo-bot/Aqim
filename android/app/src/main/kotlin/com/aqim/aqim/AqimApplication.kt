package com.aqim.aqim

import android.app.Application
import android.os.Handler
import android.os.Looper
import com.aqim.aqim.adhan.AdhanService

class AqimApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        // Android can revive the process mid-prayer without starting the service again.
        Handler(Looper.getMainLooper()).postDelayed({ AdhanService.resume(this) }, RESUME_AFTER_MILLIS)
    }

    private companion object {
        /** Long enough for Android's own restart to arrive first. */
        const val RESUME_AFTER_MILLIS = 1_500L
    }
}
