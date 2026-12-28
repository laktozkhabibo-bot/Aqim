package com.aqim.aqim.adhan

import android.app.Activity
import android.app.KeyguardManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.media.AudioManager
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.os.PowerManager
import android.os.SystemClock
import android.provider.Settings
import android.util.Log
import androidx.core.app.NotificationCompat
import androidx.core.app.ServiceCompat
import com.aqim.aqim.MainActivity
import com.aqim.aqim.R

/**
 * Owns one adhan from start to finish: sound, notification, overlay and timer.
 * The lock page is drawn twice on purpose: [LockActivity] covers the keyguard,
 * [LockOverlay] covers whatever app is open once the phone is unlocked.
 */
class AdhanService : Service() {
    private val handler = Handler(Looper.getMainLooper())
    private lateinit var store: AlarmStore
    private lateinit var audio: AudioManager
    private lateinit var player: AdhanPlayer
    private var overlay: LockOverlay? = null
    private var session: Session? = null
    private var endElapsed = 0L
    private var pendingAdhan = false
    private var filterToRestore = -1
    private var coveredSince = 0L

    private val tick = object : Runnable {
        override fun run() {
            if (update()) handler.postDelayed(this, 500)
        }
    }

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        store = AlarmStore(this)
        audio = getSystemService(AudioManager::class.java)
        player = AdhanPlayer(this) { onAdhanFinished() }
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (intent?.action == ACTION_STOP) {
            if (session == null) stopSelf(startId) else if (session?.hasPage == false) finish()
            return START_STICKY
        }
        val next = intent?.toSession() ?: store.session
        // Android requires the notification even when there is nothing left to do.
        goForeground(next)
        val active = session
        if (next == null || !next.isRunningAt(System.currentTimeMillis())) {
            // Only this start is stale: a newer prayer may be running or queued.
            if (active == null) {
                store.session = null
                stopSelf(startId)
            }
            return START_STICKY
        }
        // A repeated start must not restart the page or cut the adhan.
        if (active == null || next.startAt > active.startAt) begin(next)
        // Sticky, not redelivered: after a kill, the stored session is the truth.
        return START_STICKY
    }

    private fun begin(next: Session) {
        val resumed = store.session?.startAt == next.startAt
        handler.removeCallbacks(tick)
        player.stop()
        session = next
        current = next
        store.session = next
        endElapsed = SystemClock.elapsedRealtime() + (next.endAt - System.currentTimeMillis())
        // A lock resumed after a reboot or crash must not replay the adhan.
        pendingAdhan = !resumed
        if (resumed && !next.hasPage) {
            finish()
            return
        }
        openGate()
        if (next.hasPage) {
            wakeScreen()
            showActivity()
        }
        handler.post(tick)
    }

    /** Runs twice a second. Returns false once the session is over. */
    private fun update(): Boolean {
        // A page shorter than the adhan stays until its last word.
        val left = maxOf(endElapsed - SystemClock.elapsedRealtime(), player.leftMillis)
        if (left <= 0) {
            finish()
            return false
        }
        val inCall = audio.mode != AudioManager.MODE_NORMAL
        if (pendingAdhan && !inCall) {
            pendingAdhan = false
            player.play(fajr = session?.prayer == 0)
        }
        player.setPaused(inCall)
        if (session?.hasPage != true) return session != null
        if (inCall) {
            overlay?.hide()
            // The activity must not cover the call either.
            if (activityInFront) (lockView?.context as? Activity)?.moveTaskToBack(true)
            coveredSince = 0
        } else {
            showOverlay()
            reclaimScreen()
        }
        overlay?.view?.render(left)
        lockView?.render(left)
        return true
    }

    private fun showOverlay() {
        if (!Settings.canDrawOverlays(this)) return
        val target = overlay ?: LockOverlay(this).also { overlay = it }
        target.show()
    }

    /**
     * System Settings hides every overlay while it is open. When the overlay has
     * lost the screen for a moment, put the activity in front instead.
     */
    private fun reclaimScreen() {
        val now = SystemClock.elapsedRealtime()
        val inFront = overlay?.hasFocus == true || activityInFront
        val awake = getSystemService(PowerManager::class.java).isInteractive
        if (inFront || !awake || !Settings.canDrawOverlays(this)) {
            coveredSince = 0
            return
        }
        if (coveredSince == 0L) coveredSince = now
        if (now - coveredSince < RECLAIM_AFTER_MILLIS) return
        coveredSince = now
        launchActivity()
    }

    private fun showActivity() {
        if (!overlaySuffices()) launchActivity()
    }

    /** An unlocked phone with the overlay permit needs no heads-up banner either. */
    private fun overlaySuffices(): Boolean =
        Settings.canDrawOverlays(this) &&
            !getSystemService(KeyguardManager::class.java).isKeyguardLocked

    private fun launchActivity() {
        try {
            startActivity(lockIntent(this))
        } catch (e: RuntimeException) {
            Log.w("Aqim", "Lock page left to the full-screen notification", e)
        }
    }

    @Suppress("DEPRECATION")
    private fun wakeScreen() {
        val power = getSystemService(PowerManager::class.java)
        power.newWakeLock(
            PowerManager.SCREEN_BRIGHT_WAKE_LOCK or PowerManager.ACQUIRE_CAUSES_WAKEUP,
            "aqim:wake",
        ).acquire(10_000)
    }

    /** "Total silence" mutes even alarms, so relax it to alarms-only if allowed. */
    private fun openGate() {
        val manager = getSystemService(NotificationManager::class.java)
        if (!manager.isNotificationPolicyAccessGranted) return
        if (manager.currentInterruptionFilter != NotificationManager.INTERRUPTION_FILTER_NONE) return
        filterToRestore = NotificationManager.INTERRUPTION_FILTER_NONE
        manager.setInterruptionFilter(NotificationManager.INTERRUPTION_FILTER_ALARMS)
    }

    private fun onAdhanFinished() {
        if (filterToRestore >= 0) {
            getSystemService(NotificationManager::class.java).setInterruptionFilter(filterToRestore)
            filterToRestore = -1
        }
        if (session?.hasPage == false) handler.post { finish() }
    }

    private fun finish() {
        handler.removeCallbacks(tick)
        pendingAdhan = false
        player.stop()
        player.restoreVolume()
        overlay?.hide()
        overlay = null
        session = null
        current = null
        store.session = null
        onEnd?.invoke()
        ServiceCompat.stopForeground(this, ServiceCompat.STOP_FOREGROUND_REMOVE)
        stopSelf()
    }

    override fun onDestroy() {
        instance = null
        handler.removeCallbacks(tick)
        overlay?.hide()
        player.stop()
        current = null
        super.onDestroy()
    }

    private fun goForeground(next: Session?) {
        instance = this
        val content = if (next?.hasPage == false) soundNotification(next.prayer) else notification(next?.prayer ?: 0)
        try {
            ServiceCompat.startForeground(this, NOTIFICATION_ID, content, preferredType())
        } catch (e: SecurityException) {
            // Exact alarms were revoked, so the exempt type is closed to us.
            Log.w("Aqim", "Falling back to the media service type", e)
            ServiceCompat.startForeground(
                this, NOTIFICATION_ID, content, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK,
            )
        }
    }

    private fun preferredType(): Int = when {
        Build.VERSION.SDK_INT >= 34 -> ServiceInfo.FOREGROUND_SERVICE_TYPE_SYSTEM_EXEMPTED
        Build.VERSION.SDK_INT >= 29 -> ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK
        else -> 0
    }

    private fun notification(prayer: Int): Notification {
        val quiet = overlaySuffices()
        val channelId = if (quiet) QUIET_CHANNEL else CHANNEL
        if (quiet) {
            createChannel(QUIET_CHANNEL, "مؤقت الصلاة", NotificationManager.IMPORTANCE_LOW)
        } else {
            createChannel(CHANNEL, "الأذان", NotificationManager.IMPORTANCE_HIGH)
        }
        val open = PendingIntent.getActivity(
            this, 0, lockIntent(this),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
        return NotificationCompat.Builder(this, channelId)
            .setSmallIcon(R.drawable.ic_stat_aqim)
            .setColor(getColor(R.color.brand))
            .setContentTitle("حان وقت صلاة ${PRAYER_NAMES[prayer]}")
            .setContentText(store.city.ifEmpty { "حي على الصلاة، حي على الفلاح" })
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setPriority(
                if (quiet) NotificationCompat.PRIORITY_LOW else NotificationCompat.PRIORITY_MAX,
            )
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setOngoing(true)
            .setContentIntent(open)
            .apply { if (!quiet) setFullScreenIntent(open, true) }
            .build()
    }

    /** The adhan as a plain notification; dismissing it silences the adhan. */
    private fun soundNotification(prayer: Int): Notification {
        createChannel(CHANNEL, "الأذان", NotificationManager.IMPORTANCE_HIGH)
        val stop = PendingIntent.getService(
            this, 1, Intent(this, AdhanService::class.java).setAction(ACTION_STOP), PENDING_FLAGS,
        )
        val open = PendingIntent.getActivity(this, 2, Intent(this, MainActivity::class.java), PENDING_FLAGS)
        return NotificationCompat.Builder(this, CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_aqim)
            .setColor(getColor(R.color.brand))
            .setContentTitle("حان وقت صلاة ${PRAYER_NAMES[prayer]}")
            .setContentText("حي على الصلاة، حي على الفلاح")
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setContentIntent(open)
            .setDeleteIntent(stop)
            .addAction(0, "إيقاف الأذان", stop)
            .build()
    }

    private fun createChannel(id: String, name: String, importance: Int) {
        if (Build.VERSION.SDK_INT < 26) return
        val channel = NotificationChannel(id, name, importance)
        channel.setSound(null, null)
        channel.lockscreenVisibility = Notification.VISIBILITY_PUBLIC
        getSystemService(NotificationManager::class.java).createNotificationChannel(channel)
    }

    companion object {
        private const val CHANNEL = "adhan"
        private const val QUIET_CHANNEL = "adhan_quiet"
        private const val RECLAIM_AFTER_MILLIS = 1_200L
        private const val NOTIFICATION_ID = 7
        private const val ACTION_STOP = "com.aqim.aqim.STOP_ADHAN"
        private const val PENDING_FLAGS = PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE

        private var instance: AdhanService? = null

        /** The running session, or null. Main thread only. */
        var current: Session? = null
            private set

        /** The page inside [LockActivity] while it exists, refreshed by the same timer. */
        var lockView: LockView? = null
        var onEnd: (() -> Unit)? = null

        /** Set by [LockActivity] as it gains and loses the screen. */
        var activityInFront = false

        fun start(context: Context, session: Session) = startForeground(
            context,
            Intent(context, AdhanService::class.java)
                .putExtra("prayer", session.prayer)
                .putExtra("start", session.startAt)
                .putExtra("end", session.endAt)
                .putExtra("test", session.isTest)
                .putExtra("page", session.hasPage),
        )

        /** Brings back a prayer page that a killed process left unfinished. */
        fun resume(context: Context) {
            if (current != null) return
            val left = AlarmStore(context).session ?: return
            if (left.endAt <= System.currentTimeMillis()) return
            try {
                start(context, left)
            } catch (e: IllegalStateException) {
                Log.w("Aqim", "Android refused to resume the prayer page", e)
            }
        }

        fun lockIntent(context: Context): Intent = Intent(context, LockActivity::class.java)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_NO_USER_ACTION)

        private fun Intent.toSession(): Session? {
            val end = getLongExtra("end", 0)
            if (end == 0L) return null
            return Session(
                getIntExtra("prayer", 0),
                getLongExtra("start", 0),
                end,
                getBooleanExtra("test", false),
                getBooleanExtra("page", true),
            )
        }
    }
}
