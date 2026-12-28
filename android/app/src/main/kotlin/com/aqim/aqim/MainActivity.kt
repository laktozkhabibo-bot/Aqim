package com.aqim.aqim

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.media.MediaPlayer
import android.net.Uri
import android.provider.OpenableColumns
import android.util.Log
import android.view.WindowManager
import com.aqim.aqim.adhan.AlarmScheduler
import com.aqim.aqim.adhan.AlarmStore
import com.aqim.aqim.day.DayService
import com.aqim.aqim.day.Reminders
import com.aqim.aqim.day.Salawat
import com.aqim.aqim.day.VerseWindow
import com.ryanheise.audioservice.AudioServiceActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.EventChannel
import io.flutter.plugin.common.MethodCall
import io.flutter.plugin.common.MethodChannel
import java.io.File
import java.io.IOException

class MainActivity : AudioServiceActivity() {
    private lateinit var permissions: Permissions
    private lateinit var compass: Compass
    private val store by lazy { AlarmStore(this) }
    private val verse by lazy { VerseWindow(this) }
    private var pendingPick: MethodChannel.Result? = null
    private var pendingFajr = false
    private var previewPlayer: MediaPlayer? = null
    private var previewResult: MethodChannel.Result? = null

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        permissions = Permissions(this)
        compass = Compass(this)
        val messenger = flutterEngine.dartExecutor.binaryMessenger
        MethodChannel(messenger, "aqim/system").setMethodCallHandler(::handle)
        EventChannel(messenger, "aqim/compass").setStreamHandler(compass)
    }

    private fun handle(call: MethodCall, result: MethodChannel.Result) {
        when (call.method) {
            "schedule" -> {
                store.saveSchedule(
                    call.argument<String>("times") ?: "",
                    call.argument<String>("city") ?: "",
                )
                store.pageMinutes = call.argument<Int>("pageMinutes") ?: 0
                store.isDark = call.argument<Boolean>("dark") ?: false
                store.showsBar = call.argument<Boolean>("bar") ?: true
                store.showsVerse = call.argument<Boolean>("verse") ?: false
                store.showsVerseInApp = call.argument<Boolean>("verseInApp") ?: false
                store.dhikrMinutes = call.argument<Int>("dhikrMinutes") ?: 0
                store.salawatMinutes = call.argument<Int>("salawatMinutes") ?: 0
                store.salawatRestsAtNight = call.argument<Boolean>("salawatRests") ?: true
                store.remindsWird = call.argument<Boolean>("remindsWird") ?: false
                store.nameMinute = call.argument<Int>("nameMinute") ?: -1
                store.firstNameDay = (call.argument<Int>("firstNameDay") ?: 0).toLong()
                AlarmScheduler.scheduleNext(applicationContext)
                Reminders.arm(applicationContext)
                Salawat.arm(applicationContext)
                DayService.sync(applicationContext)
                result.success(null)
            }
            "test" -> {
                AlarmScheduler.scheduleTest(applicationContext, call.argument<Int>("prayer") ?: 1, 10_000)
                result.success(null)
            }
            "nextVerse" -> result.success(store.nextVerse)
            "setNextVerse" -> {
                store.nextVerse = call.argument<Int>("ayah") ?: 1
                result.success(null)
            }
            "tryVerse" -> result.success(DayService.showVerse())
            "tryDhikr" -> result.success(DayService.showDhikr())
            "trySalawat" -> {
                Salawat.play(applicationContext)
                result.success(null)
            }
            "greet" -> {
                if (store.showsVerseInApp && !DayService.isShowingVerse && !verse.isShown) {
                    DayService.showNext(store, verse)
                }
                result.success(null)
            }
            "takeOpen" -> {
                result.success(intent.getStringExtra(EXTRA_OPEN))
                intent.removeExtra(EXTRA_OPEN)
            }
            "takeAyah" -> {
                result.success(intent.getIntExtra(EXTRA_AYAH, 0))
                intent.removeExtra(EXTRA_AYAH)
            }
            "share" -> {
                val send = Intent(Intent.ACTION_SEND)
                    .setType("text/plain")
                    .putExtra(Intent.EXTRA_TEXT, call.argument<String>("text") ?: "")
                startActivity(Intent.createChooser(send, null))
                result.success(null)
            }
            "keepAwake" -> {
                val flag = WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON
                if (call.argument<Boolean>("on") == true) window.addFlags(flag) else window.clearFlags(flag)
                result.success(null)
            }
            "permissions" -> result.success(permissions.status())
            "request" -> {
                permissions.request(call.argument<String>("name") ?: "")
                result.success(null)
            }
            "hasCompass" -> result.success(compass.isAvailable)
            "sounds" -> result.success(sounds())
            "pickSound" -> pickSound(call.argument<Boolean>("fajr") ?: false, result)
            "clearSound" -> {
                store.customSound(call.argument<Boolean>("fajr") ?: false).delete()
                result.success(null)
            }
            "preview" -> preview(call.argument<Boolean>("fajr") ?: false, result)
            "stopPreview" -> {
                stopPreview()
                result.success(null)
            }
            else -> result.notImplemented()
        }
    }

    /** Answers [result] when the sound ends or is stopped. */
    private fun preview(fajr: Boolean, result: MethodChannel.Result) {
        stopPreview()
        val player = MediaPlayer()
        previewPlayer = player
        previewResult = result
        try {
            // As the alarm chooses: fajr's own file, else the general one, else the app's.
            val file = listOf(fajr, false).map(store::customSound).firstOrNull { it.exists() }
            if (file == null) {
                resources.openRawResourceFd(R.raw.adhan).use {
                    player.setDataSource(it.fileDescriptor, it.startOffset, it.length)
                }
            } else {
                player.setDataSource(file.path)
            }
            // A screen that goes to sleep would stop it before its end.
            window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
            player.setOnPreparedListener { it.start() }
            player.setOnCompletionListener { stopPreview() }
            player.setOnErrorListener { _, _, _ ->
                stopPreview(failed = true)
                true
            }
            player.prepareAsync()
        } catch (e: IOException) {
            Log.w("Aqim", "Cannot preview the adhan", e)
            stopPreview(failed = true)
        }
    }

    private fun stopPreview(failed: Boolean = false) {
        if (previewPlayer != null) window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        previewPlayer?.release()
        previewPlayer = null
        val result = previewResult ?: return
        previewResult = null
        if (failed) result.error("bad_sound", null, null) else result.success(null)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
    }

    override fun onStop() {
        stopPreview()
        super.onStop()
    }

    override fun onDestroy() {
        verse.close()
        super.onDestroy()
    }

    private fun sounds(): Map<String, Any?> = mapOf(
        "regular" to store.soundName(false),
        "fajr" to store.soundName(true),
    )

    private fun pickSound(fajr: Boolean, result: MethodChannel.Result) {
        pendingPick?.success(false)
        pendingPick = result
        pendingFajr = fajr
        val intent = Intent(Intent.ACTION_OPEN_DOCUMENT)
            .addCategory(Intent.CATEGORY_OPENABLE)
            .setType("audio/*")
        try {
            @Suppress("DEPRECATION")
            startActivityForResult(intent, PICK_SOUND)
        } catch (e: ActivityNotFoundException) {
            pendingPick = null
            result.error("no_picker", e.message, null)
        }
    }

    @Deprecated("FlutterActivity still routes results here")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        @Suppress("DEPRECATION")
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode != PICK_SOUND) return
        val result = pendingPick ?: return
        pendingPick = null
        val uri = data?.data
        if (resultCode != Activity.RESULT_OK || uri == null) {
            result.success(false)
            return
        }
        val fajr = pendingFajr
        Thread {
            val saved = copySound(uri, fajr, displayName(uri))
            runOnUiThread {
                if (saved) result.success(true) else result.error("bad_sound", null, null)
            }
        }.start()
    }

    /** Copies to a side file and proves it plays before replacing the current adhan. */
    private fun copySound(uri: Uri, fajr: Boolean, name: String): Boolean {
        val target = store.customSound(fajr)
        val draft = File(target.path + ".new")
        return try {
            contentResolver.openInputStream(uri)?.use { input ->
                draft.outputStream().use { input.copyTo(it) }
            } ?: return false
            val probe = MediaPlayer()
            try {
                probe.setDataSource(draft.path)
                probe.prepare()
            } finally {
                probe.release()
            }
            store.saveSoundName(fajr, name)
            draft.renameTo(target)
        } catch (e: IOException) {
            Log.w("Aqim", "Rejected adhan file", e)
            draft.delete()
            false
        } catch (e: SecurityException) {
            Log.w("Aqim", "Cannot read adhan file", e)
            draft.delete()
            false
        }
    }

    private fun displayName(uri: Uri): String =
        contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use {
            if (it.moveToFirst()) it.getString(0) else null
        } ?: "ملف صوتي"

    companion object {
        /** The ayah to open, sent by the unlock window. */
        const val EXTRA_AYAH = "ayah"

        /** Where a notification leads: "wird", "name" or "session:CODE". */
        const val EXTRA_OPEN = "open"
        private const val PICK_SOUND = 21
    }
}
