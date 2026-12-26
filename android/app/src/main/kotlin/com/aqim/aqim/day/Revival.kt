package com.aqim.aqim.day

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.SystemClock
import android.os.UserManager
import com.aqim.aqim.adhan.AlarmStore

/**
 * Brings [DayService] back where the phone's maker stops it to save battery.
 * The alarm never wakes the phone: when it is overdue it goes off as the screen
 * comes on, which is exactly when the service is needed. It also asks the sessions
 * whether a friend called.
 */
class Revival : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (!DayService.isRunning) DayService.sync(context)
        arm(context)
        askForCalls(context.applicationContext)
    }

    /** Whether a friend called me in a session. What the app saved can be read only once unlocked. */
    private fun askForCalls(context: Context) {
        val isUnlocked = Build.VERSION.SDK_INT < 24 || context.getSystemService(UserManager::class.java).isUserUnlocked
        if (!isUnlocked || !AlarmStore(context).remindsWird) return
        val pending = goAsync()
        Thread {
            try {
                Friends(context).lookForCalls()
            } finally {
                pending.finish()
            }
        }.start()
    }

    companion object {
        private const val REQUEST = 5
        private const val SOON_MILLIS = 2_000L

        fun arm(context: Context, soon: Boolean = false) {
            val fire = PendingIntent.getBroadcast(
                context, REQUEST, Intent(context, Revival::class.java),
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
            )
            val wait = if (soon) SOON_MILLIS else AlarmManager.INTERVAL_FIFTEEN_MINUTES
            context.getSystemService(AlarmManager::class.java)
                .set(AlarmManager.ELAPSED_REALTIME, SystemClock.elapsedRealtime() + wait, fire)
        }
    }
}
