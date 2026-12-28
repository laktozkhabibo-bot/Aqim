package com.aqim.aqim.adhan

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.util.Log
import androidx.core.content.ContextCompat
import com.aqim.aqim.MainActivity
import com.aqim.aqim.day.DayService
import com.aqim.aqim.day.Reminders
import com.aqim.aqim.day.Salawat

object AlarmScheduler {
    private const val REQUEST_PRAYER = 1
    private const val REQUEST_TEST = 2

    /** Arms the next prayer only; each firing arms the one after it. */
    fun scheduleNext(context: Context) {
        val next = AlarmStore(context).nextAfter(System.currentTimeMillis()) ?: return
        arm(context, next, REQUEST_PRAYER, test = false)
    }

    fun scheduleTest(context: Context, prayer: Int, delayMillis: Long) =
        arm(context, PrayerTime(prayer, System.currentTimeMillis() + delayMillis), REQUEST_TEST, test = true)

    private fun arm(context: Context, time: PrayerTime, request: Int, test: Boolean) {
        val manager = context.getSystemService(AlarmManager::class.java)
        val intent = Intent(context, AlarmReceiver::class.java)
            .putExtra("prayer", time.prayer)
            .putExtra("at", time.atMillis)
            .putExtra("test", test)
        val flags = PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        val fire = PendingIntent.getBroadcast(context, request, intent, flags)
        val show = PendingIntent.getActivity(context, 0, Intent(context, MainActivity::class.java), flags)
        try {
            // setAlarmClock is the only kind Doze never delays.
            manager.setAlarmClock(AlarmManager.AlarmClockInfo(time.atMillis, show), fire)
        } catch (e: SecurityException) {
            Log.w("Aqim", "Exact alarms not allowed; falling back to inexact", e)
            manager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, time.atMillis, fire)
        }
    }
}

class AlarmReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        AlarmScheduler.scheduleNext(context)
        Reminders.arm(context)
        Salawat.arm(context)
        val at = intent.getLongExtra("at", System.currentTimeMillis())
        val test = intent.getBooleanExtra("test", false)
        DayService.sync(context)
        val pageMinutes = AlarmStore(context).pageMinutes
        val minutes = when {
            pageMinutes == 0 -> LONGEST_ADHAN_MINUTES
            test -> 1
            else -> pageMinutes
        }
        val end = at + minutes * 60_000L
        if (System.currentTimeMillis() >= end) return
        AdhanService.start(context, Session(intent.getIntExtra("prayer", 0), at, end, test, pageMinutes > 0))
    }

    private companion object {
        /** The service ends with the sound; this is for one that never starts. */
        const val LONGEST_ADHAN_MINUTES = 15
    }
}

/** Re-arms after reboot, update, or clock change, and resumes an interrupted lock. */
class RescheduleReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        AlarmScheduler.scheduleNext(context)
        Reminders.arm(context)
        Salawat.arm(context)
        DayService.sync(context)
        val booted = intent.action == Intent.ACTION_BOOT_COMPLETED ||
            intent.action == Intent.ACTION_LOCKED_BOOT_COMPLETED
        if (!booted || AdhanService.current != null) return
        val store = AlarmStore(context)
        val session = store.session ?: return
        if (session.isRunningAt(System.currentTimeMillis())) {
            AdhanService.start(context, session)
        } else {
            store.session = null
        }
    }
}

internal fun startForeground(context: Context, intent: Intent) =
    ContextCompat.startForegroundService(context, intent)
