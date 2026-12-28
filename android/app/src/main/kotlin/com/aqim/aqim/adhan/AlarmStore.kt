package com.aqim.aqim.adhan

import android.content.Context
import android.content.SharedPreferences
import android.os.Build
import java.io.File

/** One prayer occurrence. [prayer] is 0..4 for fajr, dhuhr, asr, maghrib, isha. */
data class PrayerTime(val prayer: Int, val atMillis: Long)

/** One adhan. Without [hasPage] it is only a sounding notification. */
data class Session(
    val prayer: Int,
    val startAt: Long,
    val endAt: Long,
    val isTest: Boolean,
    val hasPage: Boolean,
) {
    /**
     * False once it is over, and when it starts in the future: a clock that was
     * wrong and then corrected must not hold the phone until that day comes.
     */
    fun isRunningAt(now: Long): Boolean = now in (startAt - 60_000) until endAt
}

/**
 * Everything the alarm needs without Flutter. Kept in device-protected storage
 * so the adhan still works after a reboot, before the phone is first unlocked.
 */
class AlarmStore(context: Context) {
    private val safe: Context =
        if (Build.VERSION.SDK_INT >= 24) context.createDeviceProtectedStorageContext() else context
    private val prefs: SharedPreferences = safe.getSharedPreferences("aqim_alarm", Context.MODE_PRIVATE)

    /** How long the prayer page holds the phone; 0 means the adhan is a notification only. */
    var pageMinutes: Int
        get() = prefs.getInt("pageMinutes", 0)
        set(value) = prefs.edit().putInt("pageMinutes", value).apply()

    /** The dark colours, for the pages drawn without Flutter. */
    var isDark: Boolean
        get() = prefs.getBoolean("dark", false)
        set(value) = prefs.edit().putBoolean("dark", value).apply()

    var showsBar: Boolean
        get() = prefs.getBoolean("bar", true)
        set(value) = prefs.edit().putBoolean("bar", value).apply()

    var showsVerse: Boolean
        get() = prefs.getBoolean("verse", false)
        set(value) = prefs.edit().putBoolean("verse", value).apply()

    /** The ayah the next unlock shows, 1 to 6236. */
    var nextVerse: Int
        get() = prefs.getInt("nextVerse", 1)
        set(value) = prefs.edit().putInt("nextVerse", value).apply()

    /** The ayah again when the app itself is opened. */
    var showsVerseInApp: Boolean
        get() = prefs.getBoolean("verseInApp", false)
        set(value) = prefs.edit().putBoolean("verseInApp", value).apply()

    /** Minutes between two short dhikr on the screen; 0 is off. */
    var dhikrMinutes: Int
        get() = prefs.getInt("dhikrMinutes", 0)
        set(value) = prefs.edit().putInt("dhikrMinutes", value).apply()

    var nextDhikr: Int
        get() = prefs.getInt("nextDhikr", 0)
        set(value) = prefs.edit().putInt("nextDhikr", value).apply()

    /** Minutes between two spoken prayers upon the Prophet; 0 is off. A new pace starts from now. */
    var salawatMinutes: Int
        get() = prefs.getInt("salawatMinutes", 0)
        set(value) {
            if (value != salawatMinutes) nextSalawat = 0
            prefs.edit().putInt("salawatMinutes", value).apply()
        }

    var salawatRestsAtNight: Boolean
        get() = prefs.getBoolean("salawatRests", true)
        set(value) = prefs.edit().putBoolean("salawatRests", value).apply()

    /** When the next one is due; 0 when none is set. */
    var nextSalawat: Long
        get() = prefs.getLong("nextSalawat", 0)
        set(value) = prefs.edit().putLong("nextSalawat", value).apply()

    /** Whether to remind of an unread wird after Maghrib, and of absent friends. */
    var remindsWird: Boolean
        get() = prefs.getBoolean("remindsWird", false)
        set(value) = prefs.edit().putBoolean("remindsWird", value).apply()

    /** Minute of the day for the Name to learn, or -1. */
    var nameMinute: Int
        get() = prefs.getInt("nameMinute", -1)
        set(value) = prefs.edit().putInt("nameMinute", value).apply()

    /** The day, since 1970, that shows the first Name. */
    var firstNameDay: Long
        get() = prefs.getLong("firstNameDay", 0)
        set(value) = prefs.edit().putLong("firstNameDay", value).apply()

    /** Small notes the reminders keep: when each was last told. */
    fun told(what: String): Long = prefs.getLong("told:$what", 0)
    fun tell(what: String, at: Long) = prefs.edit().putLong("told:$what", at).apply()

    /** The first time of [prayer], in milliseconds, after [now]. */
    fun nextOf(prayer: Int, now: Long): Long? =
        times().firstOrNull { it.prayer == prayer && it.atMillis > now }?.atMillis

    val city: String get() = prefs.getString("city", "") ?: ""

    /** Encoded as "epochSeconds:prayer,…", ascending. */
    fun saveSchedule(encoded: String, city: String) {
        prefs.edit()
            .putString("times", encoded)
            .putString("city", city)
            .apply()
    }

    fun nextAfter(now: Long): PrayerTime? = times().firstOrNull { it.atMillis > now }

    /** The latest prayer already in, for "elapsed since". */
    fun lastBefore(now: Long): PrayerTime? = times().takeWhile { it.atMillis <= now }.lastOrNull()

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
                prefs.getBoolean("sessionPage", true),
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
                    .putBoolean("sessionPage", value.hasPage)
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

    /** The app once offered other recordings; a phone that chose one gets the adhan of today. */
    fun dropRetiredSounds() {
        for (fajr in listOf(false, true)) {
            if (soundName(fajr) in RETIRED) customSound(fajr).delete()
        }
    }

    fun saveSoundName(fajr: Boolean, name: String?) =
        prefs.edit().putString("soundName$fajr", name).apply()

    private companion object {
        val RETIRED = setOf("بسيم عظيمي", "من الحرم المكي", "عاقب عزيز", "أذان مسجّل")
    }
}
