package com.aqim.aqim.day

import android.app.KeyguardManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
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
import android.widget.RemoteViews
import androidx.core.app.NotificationCompat
import androidx.core.app.ServiceCompat
import androidx.core.content.ContextCompat
import com.aqim.aqim.MainActivity
import com.aqim.aqim.R
import com.aqim.aqim.adhan.AdhanService
import com.aqim.aqim.adhan.AlarmStore
import com.aqim.aqim.adhan.PRAYER_NAMES
import com.aqim.aqim.adhan.PrayerTime

/**
 * Keeps the prayer bar in the notification shade, shows an ayah after each unlock,
 * and a short dhikr now and then. Its timers run only while the screen is on: the
 * system draws both clocks, and each adhan alarm swaps the names.
 */
class DayService : Service() {
    private lateinit var store: AlarmStore
    private val window by lazy { VerseWindow(this) }
    private val bubble by lazy { DhikrBubble(this) }
    private val main = Handler(Looper.getMainLooper())
    private var shownSinceScreenOff = false
    private var lastDhikrAt = SystemClock.elapsedRealtime()

    private val screen = object : BroadcastReceiver() {
        override fun onReceive(context: Context, intent: Intent) {
            when (intent.action) {
                Intent.ACTION_SCREEN_OFF -> {
                    shownSinceScreenOff = false
                    main.removeCallbacks(greet)
                    main.removeCallbacks(remember)
                    window.close()
                    bubble.close()
                }
                Intent.ACTION_USER_PRESENT, Intent.ACTION_SCREEN_ON -> {
                    greetSoon()
                    armDhikr()
                }
            }
        }
    }

    /**
     * Shows the ayah once the phone is really open. Phones announce an unlock at
     * different moments, and some not at all, so this looks until it succeeds.
     */
    private val greet = object : Runnable {
        override fun run() {
            if (shownSinceScreenOff || !store.showsVerse || !isScreenOn() || !canCover()) return
            if (isLocked()) {
                main.postDelayed(this, LOOK_AGAIN_MILLIS)
            } else if (mayCover() && show()) {
                shownSinceScreenOff = true
            } else {
                main.postDelayed(this, TRY_AGAIN_MILLIS)
            }
        }
    }

    private val remember = object : Runnable {
        override fun run() {
            if (store.dhikrMinutes == 0 || !isScreenOn() || !canCover()) return
            if (isLocked() || !mayCover() || window.isShown) {
                main.postDelayed(this, AFTER_UNLOCK_MILLIS)
                return
            }
            bubble.show(nextDhikr())
            lastDhikrAt = SystemClock.elapsedRealtime()
            armDhikr()
        }
    }

    private fun greetSoon() {
        main.removeCallbacks(greet)
        main.post(greet)
    }

    /** Counts from the last dhikr, but never lands on the very moment of unlocking. */
    private fun armDhikr() {
        main.removeCallbacks(remember)
        val minutes = store.dhikrMinutes
        if (minutes == 0 || !isScreenOn()) return
        val due = lastDhikrAt + minutes * 60_000L - SystemClock.elapsedRealtime()
        main.postDelayed(remember, maxOf(due, AFTER_UNLOCK_MILLIS))
    }

    private fun nextDhikr(): String {
        val all = Adhkar.load(this)
        val index = store.nextDhikr % all.size
        store.nextDhikr = index + 1
        return all[index]
    }

    private fun isScreenOn() = getSystemService(PowerManager::class.java).isInteractive
    private fun isLocked() = getSystemService(KeyguardManager::class.java).isKeyguardLocked
    private fun canCover() = Settings.canDrawOverlays(this)

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        instance = this
        store = AlarmStore(this)
        val events = IntentFilter().apply {
            addAction(Intent.ACTION_SCREEN_ON)
            addAction(Intent.ACTION_SCREEN_OFF)
            addAction(Intent.ACTION_USER_PRESENT)
        }
        ContextCompat.registerReceiver(this, screen, events, ContextCompat.RECEIVER_NOT_EXPORTED)
        // Some phones stop the service at night; the unlock that revives it still gets its ayah.
        if (System.currentTimeMillis() - store.told("verse") > MISSED_AFTER_MILLIS) greetSoon() else shownSinceScreenOff = true
        Revival.arm(this)
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        // Android requires the notification even when the user has just switched both off.
        val type = if (Build.VERSION.SDK_INT >= 34) ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE else 0
        ServiceCompat.startForeground(this, NOTIFICATION_ID, notification(), type)
        if (!isWanted(store)) {
            ServiceCompat.stopForeground(this, ServiceCompat.STOP_FOREGROUND_REMOVE)
            stopSelf()
        } else {
            armDhikr()
        }
        return START_STICKY
    }

    override fun onDestroy() {
        instance = null
        main.removeCallbacksAndMessages(null)
        window.close()
        bubble.close()
        unregisterReceiver(screen)
        super.onDestroy()
    }

    /** Swiping the app away stops the service on some phones. */
    override fun onTaskRemoved(rootIntent: Intent?) {
        Revival.arm(this, soon = true)
        super.onTaskRemoved(rootIntent)
    }

    /** The prayer page and phone calls come first. */
    private fun mayCover(): Boolean =
        AdhanService.current?.hasPage != true &&
            getSystemService(AudioManager::class.java).mode == AudioManager.MODE_NORMAL

    private fun show(): Boolean {
        if (!canCover()) return false
        bubble.close()
        return showNext(store, window)
    }

    private fun notification(): Notification {
        val now = System.currentTimeMillis()
        val next = store.nextAfter(now)
        val last = store.lastBefore(now)
        createChannel()
        val open = PendingIntent.getActivity(
            this, 3, Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
        // Android 14 lets people swipe this away; it was asked to stay, so it returns.
        val restore = PendingIntent.getService(
            this, 4, Intent(this, DayService::class.java),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
        val builder = NotificationCompat.Builder(this, CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_aqim)
            .setColor(getColor(R.color.brand))
            .setContentIntent(open)
            .setDeleteIntent(restore)
            .setOngoing(true)
            .setSilent(true)
            .setShowWhen(false)
            .setOnlyAlertOnce(true)
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
            .setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE)
        if (!store.showsBar || next == null) {
            return builder.setContentTitle("أَقِمْ").setContentText("آية وذكر يرافقان يومك").build()
        }
        val bar = bar(next, last, now)
        return builder
            .setStyle(NotificationCompat.DecoratedCustomViewStyle())
            .setCustomContentView(bar)
            .setCustomBigContentView(bar)
            .build()
    }

    private fun bar(next: PrayerTime, last: PrayerTime?, now: Long): RemoteViews {
        val views = RemoteViews(packageName, R.layout.prayer_bar)
        val clock = SystemClock.elapsedRealtime()
        views.setTextViewText(R.id.next_name, "بقي على ${PRAYER_NAMES[next.prayer]}")
        views.setChronometer(R.id.next_clock, clock + (next.atMillis - now), null, true)
        views.setChronometerCountDown(R.id.next_clock, true)
        if (last == null) {
            views.setViewVisibility(R.id.last_group, android.view.View.GONE)
        } else {
            views.setTextViewText(R.id.last_name, "مضى على ${PRAYER_NAMES[last.prayer]}")
            views.setChronometer(R.id.last_clock, clock - (now - last.atMillis), null, true)
        }
        return views
    }

    private fun createChannel() {
        if (Build.VERSION.SDK_INT < 26) return
        val channel = NotificationChannel(CHANNEL, "شريط الصلاة", NotificationManager.IMPORTANCE_LOW)
        channel.setShowBadge(false)
        channel.lockscreenVisibility = Notification.VISIBILITY_PUBLIC
        getSystemService(NotificationManager::class.java).createNotificationChannel(channel)
    }

    companion object {
        private const val CHANNEL = "prayer_bar"
        private const val NOTIFICATION_ID = 8
        private const val LOOK_AGAIN_MILLIS = 350L
        private const val TRY_AGAIN_MILLIS = 2_000L
        private const val AFTER_UNLOCK_MILLIS = 20_000L
        private const val MISSED_AFTER_MILLIS = 5 * 60_000L
        private var instance: DayService? = null

        private fun isWanted(store: AlarmStore) =
            store.showsVerse || store.dhikrMinutes > 0 || (store.showsBar && store.nextAfter(System.currentTimeMillis()) != null)

        /** Starts, refreshes or stops the service to match the settings. */
        fun sync(context: Context) {
            if (instance == null && !isWanted(AlarmStore(context))) return
            try {
                ContextCompat.startForegroundService(context, Intent(context, DayService::class.java))
            } catch (e: IllegalStateException) {
                Log.w("Aqim", "The prayer bar waits for the next alarm or launch", e)
            }
        }

        /** Shows the next ayah now, for the "try it" button. */
        fun showVerse(): Boolean = instance?.show() ?: false

        /** Shows a dhikr now, for the "try it" button. */
        fun showDhikr(): Boolean {
            val service = instance ?: return false
            if (!service.canCover()) return false
            service.bubble.show(service.nextDhikr())
            return true
        }

        val isRunning: Boolean get() = instance != null
        val isShowingVerse: Boolean get() = instance?.let { it.store.showsVerse && it.window.isShown } ?: false

        /** Shows the next ayah in [window], and moves on only if it was really shown. */
        fun showNext(store: AlarmStore, window: VerseWindow): Boolean {
            val ayah = store.nextVerse
            if (!window.show(ayah)) return false
            store.nextVerse = ayah % Ayahs.COUNT + 1
            store.tell("verse", System.currentTimeMillis())
            return true
        }
    }
}
