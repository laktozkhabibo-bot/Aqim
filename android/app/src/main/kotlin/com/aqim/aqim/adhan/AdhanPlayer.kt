package com.aqim.aqim.adhan

import android.content.Context
import android.media.AudioAttributes
import android.media.AudioFocusRequest
import android.media.AudioManager
import android.media.MediaPlayer
import android.media.RingtoneManager
import android.net.Uri
import android.os.Build
import android.os.PowerManager
import android.util.Log

/** Plays the adhan once on the alarm stream, starting at full volume. */
class AdhanPlayer(private val context: Context, private val onFinished: () -> Unit) {
    private val audio = context.getSystemService(AudioManager::class.java)
    private val store = AlarmStore(context)
    private var player: MediaPlayer? = null
    private var focus: AudioFocusRequest? = null
    private var paused = false

    private val attributes = AudioAttributes.Builder()
        .setUsage(AudioAttributes.USAGE_ALARM)
        .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
        .build()

    fun play(fajr: Boolean) {
        raiseVolume()
        requestFocus()
        for (uri in sources(fajr)) {
            if (tryPlay(uri)) return
        }
        Log.e("Aqim", "No playable adhan or alarm sound")
        stop()
    }

    private fun sources(fajr: Boolean): List<Uri> = buildList {
        addAdhan(fajr)
        // A regular adhan beats a phone beep when the Fajr file is missing or damaged.
        if (fajr) addAdhan(false)
        RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM)?.let { add(it) }
        RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE)?.let { add(it) }
    }

    private fun MutableList<Uri>.addAdhan(fajr: Boolean) {
        store.customSound(fajr).takeIf { it.exists() }?.let { add(Uri.fromFile(it)) }
        val name = if (fajr) "adhan_fajr" else "adhan"
        val id = context.resources.getIdentifier(name, "raw", context.packageName)
        if (id != 0) add(Uri.parse("android.resource://${context.packageName}/$id"))
    }

    private fun tryPlay(uri: Uri): Boolean {
        val candidate = MediaPlayer()
        return try {
            candidate.setAudioAttributes(attributes)
            candidate.setDataSource(context, uri)
            candidate.setWakeMode(context, PowerManager.PARTIAL_WAKE_LOCK)
            candidate.setOnCompletionListener { stop() }
            candidate.setOnErrorListener { _, _, _ -> stop(); true }
            candidate.prepare()
            candidate.start()
            player = candidate
            paused = false
            true
        } catch (e: Exception) {
            Log.w("Aqim", "Cannot play $uri", e)
            candidate.release()
            false
        }
    }

    /** How much of the adhan is still to be heard; 0 when none is playing. */
    val leftMillis: Long
        get() {
            val current = player ?: return 0
            return (current.duration - current.currentPosition).coerceAtLeast(1).toLong()
        }

    fun setPaused(value: Boolean) {
        val current = player ?: return
        if (value == paused) return
        paused = value
        if (value) current.pause() else current.start()
    }

    fun stop() {
        val current = player
        player = null
        current?.release()
        restoreVolume()
        if (Build.VERSION.SDK_INT >= 26) focus?.let { audio.abandonAudioFocusRequest(it) }
        focus = null
        if (current != null) onFinished()
    }

    private fun raiseVolume() {
        if (store.volumeToRestore < 0) {
            store.volumeToRestore = audio.getStreamVolume(AudioManager.STREAM_ALARM)
        }
        setVolume(audio.getStreamMaxVolume(AudioManager.STREAM_ALARM))
    }

    fun restoreVolume() {
        val previous = store.volumeToRestore
        if (previous < 0) return
        setVolume(previous)
        store.volumeToRestore = -1
    }

    private fun setVolume(level: Int) {
        try {
            audio.setStreamVolume(AudioManager.STREAM_ALARM, level, 0)
        } catch (e: SecurityException) {
            Log.w("Aqim", "Do Not Disturb blocks changing the alarm volume", e)
        }
    }

    private fun requestFocus() {
        if (Build.VERSION.SDK_INT < 26) return
        focus = AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT)
            .setAudioAttributes(attributes)
            .setOnAudioFocusChangeListener { }
            .build()
            .also { audio.requestAudioFocus(it) }
    }
}
