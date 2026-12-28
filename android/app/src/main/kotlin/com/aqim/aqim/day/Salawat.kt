package com.aqim.aqim.day

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.media.AudioAttributes
import android.media.AudioManager
import android.media.MediaPlayer
import android.os.PowerManager
import android.util.Log
import com.aqim.aqim.R
import com.aqim.aqim.adhan.AdhanService
import com.aqim.aqim.adhan.AlarmStore
import java.io.IOException
import java.util.Calendar

/**
 * Says the prayer upon the Prophet every so often, screen on or off. It plays as a
 * notification sound, so the phone's silent mode and do-not-disturb quiet it.
 */
object Salawat {
    private const val REQUEST = 6
    private const val NIGHT_STARTS = 23
    private const val NIGHT_ENDS = 5
    private var player: MediaPlayer? = null

    /** Arms the next one, keeping the time already set while it still fits; safe to call at any time. */
    fun arm(context: Context) {
        val store = AlarmStore(context)
        val manager = context.getSystemService(AlarmManager::class.java)
        val fire = PendingIntent.getBroadcast(
            context, REQUEST, Intent(context, SalawatReceiver::class.java),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
        if (store.salawatMinutes == 0) {
            store.nextSalawat = 0
            manager.cancel(fire)
            return
        }
        val now = System.currentTimeMillis()
        val latest = afterNight(store, now + store.salawatMinutes * 60_000L)
        val at = store.nextSalawat.takeIf { it > now && it <= latest } ?: latest
        store.nextSalawat = at
        try {
            manager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, fire)
        } catch (e: SecurityException) {
            Log.w("Aqim", "Exact alarms not allowed; the salawat may be a little late", e)
            manager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, fire)
        }
    }

    private fun afterNight(store: AlarmStore, at: Long): Long {
        if (!store.salawatRestsAtNight) return at
        val time = Calendar.getInstance().apply { timeInMillis = at }
        val hour = time.get(Calendar.HOUR_OF_DAY)
        if (hour in NIGHT_ENDS until NIGHT_STARTS) return at
        if (hour >= NIGHT_STARTS) time.add(Calendar.DAY_OF_YEAR, 1)
        time.set(Calendar.HOUR_OF_DAY, NIGHT_ENDS)
        time.set(Calendar.MINUTE, 0)
        time.set(Calendar.SECOND, 0)
        return time.timeInMillis
    }

    /** The adhan, a call, and a recitation being listened to come first. */
    fun mayPlay(context: Context): Boolean {
        val audio = context.getSystemService(AudioManager::class.java)
        return AdhanService.current == null &&
            audio.mode == AudioManager.MODE_NORMAL &&
            !audio.isMusicActive &&
            audio.ringerMode == AudioManager.RINGER_MODE_NORMAL
    }

    /** Plays it once and then calls [done], also when it cannot be played. */
    fun play(context: Context, done: () -> Unit = {}) {
        val app = context.applicationContext
        stop()
        val attributes = AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_NOTIFICATION)
            .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
            .build()
        val next = MediaPlayer()
        player = next
        fun end() {
            if (player === next) stop()
            done()
        }
        try {
            next.setAudioAttributes(attributes)
            next.setWakeMode(app, PowerManager.PARTIAL_WAKE_LOCK)
            app.resources.openRawResourceFd(R.raw.salawat).use {
                next.setDataSource(it.fileDescriptor, it.startOffset, it.length)
            }
            next.setOnCompletionListener { end() }
            next.setOnErrorListener { _, what, extra ->
                Log.w("Aqim", "The salawat did not play: $what/$extra")
                end()
                true
            }
            next.prepare()
            next.start()
        } catch (e: IOException) {
            Log.w("Aqim", "Cannot play the salawat", e)
            end()
        }
    }

    private fun stop() {
        player?.release()
        player = null
    }
}

class SalawatReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val store = AlarmStore(context)
        store.nextSalawat = 0
        Salawat.arm(context)
        if (store.salawatMinutes == 0 || !Salawat.mayPlay(context)) return
        // Four seconds of sound; the receiver may live for ten.
        val pending = goAsync()
        Salawat.play(context) { pending.finish() }
    }
}
