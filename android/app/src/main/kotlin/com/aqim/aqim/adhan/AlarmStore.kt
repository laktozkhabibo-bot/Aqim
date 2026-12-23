package com.aqim.aqim.adhan

import android.content.Context
import android.content.SharedPreferences
import android.os.Build
import java.io.File

/** One prayer occurrence. [prayer] is 0..4 for fajr, dhuhr, asr, maghrib, isha. */
data class PrayerTime(val prayer: Int, val atMillis: Long)

/** The lock screen that is running now, or was running when the process died. */
data class Session(val prayer: Int, val startAt: Long, val endAt: Long, val isTest: Boolean)

/**
 * Everything the alarm needs without Flutter. Kept in device-protected storage
 * so the adhan still works after a reboot, before the phone is first unlocked.
 */
class AlarmStore(context: Context) {
    private val safe: Context =
        if (Build.VERSION.SDK_INT >= 24) context.createDeviceProtectedStorageContext() else context
    private val prefs: SharedPreferences = safe.getSharedPreferences("aqim_alarm", Context.MODE_PRIVATE)

    val lockMinutes: Int get() = prefs.getInt("lockMinutes", 20)
    val city: String get() = prefs.getString("city", "") ?: ""

    /** Encoded as "epochSeconds:prayer,…", ascending. */
    fun saveSchedule(encoded: String, city: String, lockMinutes: Int) {
        prefs.edit()
            .putString("times", encoded)
            .putString("city", city)
            .putInt("lockMinutes", lockMinutes)
            .apply()
    }

    fun nextAfter(now: Long): PrayerTime? = times().firstOrNull { it.atMillis > now }

    fun daysLeft(now: Long): Long =
        times().lastOrNull()?.let { (it.atMillis - now) / 86_400_000L } ?: 0L

    private fun times(): Sequence<PrayerTime> =
        (prefs.getString("times", "") ?: "").splitToSequence(',').mapNotNull { item ->
            val parts = item.split(':')
            val at = parts.getOrNull(0)?.toLongOrNull()
            val prayer = parts.getOrNull(1)?.toIntOrNull()
            if (at == null || prayer == null) null else PrayerTime(prayer, at * 1000)
        }

    var session: Session?
        get() {
            val end = prefs.getLong("sessionEnd", 0)
            if (end == 0L) return null
            return Session(
                prefs.getInt("sessionPrayer", 0),
                prefs.getLong("sessionStart", 0),
                end,
                prefs.getBoolean("sessionTest", false),
            )
        }
        set(value) {
            val edit = prefs.edit()
            if (value == null) {
                edit.remove("sessionEnd")
            } else {
                edit.putInt("sessionPrayer", value.prayer)
                    .putLong("sessionStart", value.startAt)
                    .putLong("sessionEnd", value.endAt)
                    .putBoolean("sessionTest", value.isTest)
            }
            edit.commit()
        }

    /** The alarm volume the user had before the adhan, or -1 when nothing is owed. */
    var volumeToRestore: Int
        get() = prefs.getInt("restoreVolume", -1)
        set(value) = prefs.edit().putInt("restoreVolume", value).apply()

    fun customSound(fajr: Boolean): File = File(safe.filesDir, if (fajr) "adhan_fajr" else "adhan")

    fun soundName(fajr: Boolean): String? =
        if (customSound(fajr).exists()) prefs.getString("soundName$fajr", null) else null

    fun saveSoundName(fajr: Boolean, name: String?) =
        prefs.edit().putString("soundName$fajr", name).apply()
}
