package com.aqim.aqim

import android.app.Application
import android.os.Handler
import android.os.Looper
import com.aqim.aqim.adhan.AdhanService
import com.aqim.aqim.adhan.AlarmStore
import com.aqim.aqim.day.DayService

class AqimApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        AlarmStore(this).dropRetiredSounds()
        // Android can revive the process mid-prayer without starting the service again.
        Handler(Looper.getMainLooper()).postDelayed(
            {
                AdhanService.resume(this)
                DayService.sync(this)
            },
            RESUME_AFTER_MILLIS,
        )
    }

    private companion object {
        /** Long enough for Android's own restart to arrive first. */
        const val RESUME_AFTER_MILLIS = 1_500L
    }
}
