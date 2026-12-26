package com.aqim.aqim.day

import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build
import android.util.Log
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import com.aqim.aqim.MainActivity
import com.aqim.aqim.R
import com.aqim.aqim.adhan.AlarmStore
import java.io.IOException
import java.util.Calendar
import java.util.zip.GZIPInputStream
import org.json.JSONException
import org.json.JSONObject

private const val MAGHRIB = 3

/** Days since 1970 in the phone's own calendar, as the sessions count them. */
internal fun today(now: Long = System.currentTimeMillis()): Long =
    Math.floorDiv(now + Calendar.getInstance().timeZone.getOffset(now), 86_400_000L)

/** The daily notifications: the wird after Maghrib, friends who stopped, and a Name to learn. */
object Reminders {
    private const val AFTER_MAGHRIB_MILLIS = 30 * 60_000L
    private const val RETRY_MILLIS = 40 * 60_000L

    enum class Kind { WIRD, NAME, FRIENDS }

    /** Arms the next of each; safe to call at any time. */
    fun arm(context: Context) {
        val store = AlarmStore(context)
        val now = System.currentTimeMillis()
        Revival.arm(context)
        // Looking back half an hour keeps tonight's reminder when called just after Maghrib.
        store.nextOf(MAGHRIB, now - AFTER_MAGHRIB_MILLIS)?.let { set(context, Kind.WIRD, it + AFTER_MAGHRIB_MILLIS) }
        if (store.nameMinute >= 0) set(context, Kind.NAME, nextMinute(store.nameMinute, now)) else cancel(context, Kind.NAME)
    }

    /** Asks the sessions again later, when there was no connection. */
    fun retryFriends(context: Context) =
        set(context, Kind.FRIENDS, System.currentTimeMillis() + RETRY_MILLIS)

    private fun nextMinute(minute: Int, now: Long): Long {
        val at = Calendar.getInstance().apply {
            timeInMillis = now
            set(Calendar.HOUR_OF_DAY, minute / 60)
            set(Calendar.MINUTE, minute % 60)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }
        if (at.timeInMillis <= now) at.add(Calendar.DAY_OF_YEAR, 1)
        return at.timeInMillis
    }

    private fun fire(context: Context, kind: Kind): PendingIntent = PendingIntent.getBroadcast(
        context, 10 + kind.ordinal, Intent(context, ReminderReceiver::class.java).putExtra("kind", kind.name),
        PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
    )

    private fun set(context: Context, kind: Kind, at: Long) {
        val manager = context.getSystemService(AlarmManager::class.java)
        try {
            manager.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, fire(context, kind))
        } catch (e: SecurityException) {
            Log.w("Aqim", "Exact alarms not allowed; the reminder may be a little late", e)
            manager.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, fire(context, kind))
        }
    }

    private fun cancel(context: Context, kind: Kind) =
        context.getSystemService(AlarmManager::class.java).cancel(fire(context, kind))

    /** [open] tells the app where to go: "wird", "name" or "session:CODE". */
    fun notify(context: Context, id: Int, channel: Channel, title: String, text: String, open: String) {
        val manager = NotificationManagerCompat.from(context)
        if (!manager.areNotificationsEnabled()) return
        if (Build.VERSION.SDK_INT >= 26) {
            context.getSystemService(NotificationManager::class.java).createNotificationChannel(
                NotificationChannel(channel.id, channel.label, NotificationManager.IMPORTANCE_DEFAULT),
            )
        }
        val tap = PendingIntent.getActivity(
            context, id,
            Intent(context, MainActivity::class.java)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
                .putExtra(MainActivity.EXTRA_OPEN, open),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
        val notification = NotificationCompat.Builder(context, channel.id)
            .setSmallIcon(R.drawable.ic_stat_aqim)
            .setColor(context.getColor(R.color.brand))
            .setContentTitle(title)
            .setContentText(text)
            .setStyle(NotificationCompat.BigTextStyle().bigText(text))
            .setContentIntent(tap)
            .setAutoCancel(true)
            .build()
        try {
            manager.notify(id, notification)
        } catch (e: SecurityException) {
            Log.w("Aqim", "Notifications are not allowed", e)
        }
    }

    enum class Channel(val id: String, val label: String) {
        WIRD("wird", "تذكير الورد"),
        FRIENDS("friends", "رفقاء الورد"),
        NAMES("names", "أسماء الله الحسنى"),
    }
}

class ReminderReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        Reminders.arm(context)
        val app = context.applicationContext
        val store = AlarmStore(app)
        when (intent.getStringExtra("kind")) {
            Reminders.Kind.WIRD.name -> if (store.remindsWird) {
                remindOfWird(app)
                askFriends(app)
            }
            Reminders.Kind.NAME.name -> {
                teachName(app, store)
                if (store.remindsWird) askFriends(app)
            }
            Reminders.Kind.FRIENDS.name -> if (store.remindsWird) askFriends(app)
        }
    }

    private fun remindOfWird(context: Context) {
        val left = Wird.read(context)?.leftToday() ?: return
        if (left <= 0) return
        val title = TITLES[(today() % TITLES.size).toInt()]
        Reminders.notify(context, 31, Reminders.Channel.WIRD, title, "بقي من وردك اليوم ${pages(left)}.", "wird")
    }

    /** Reads the sessions off the main thread; the receiver is kept alive meanwhile. */
    private fun askFriends(context: Context) {
        val pending = goAsync()
        Thread {
            try {
                Friends(context).look()
            } finally {
                pending.finish()
            }
        }.start()
    }

    private fun teachName(context: Context, store: AlarmStore) {
        if (store.nameMinute < 0) return
        try {
            val json = GZIPInputStream(context.assets.open("flutter_assets/assets/data/names.json.gz"))
                .bufferedReader().use { JSONObject(it.readText()) }
            val names = json.getJSONArray("names")
            // As DivineNames.current in lib/data/names.dart: the day's, or the first after it not yet learned.
            val first = Math.floorMod(today() - store.firstNameDay, names.length().toLong()).toInt()
            val learned = learnedNames(context)
            val name = (0 until names.length()).map { names.getJSONObject((first + it) % names.length()) }
                .let { all -> all.firstOrNull { it.getString("name") !in learned } ?: all.first() }
            // The short meaning, then more of it; a Name known by a hadith opens on its page.
            val texts = listOfNotNull(
                name.optJSONArray("brief")?.getString(0),
                name.optJSONArray("detail")?.optJSONArray(0)?.getString(0),
                name.optJSONArray("said")?.getString(0),
            ).distinct()
            Reminders.notify(
                context, 33, Reminders.Channel.NAMES,
                "تعلّم اليوم اسم الله: ${name.getString("name")}",
                texts.joinToString("\n").ifEmpty { "اقرأ دليله من السنة وشرحه." },
                "name",
            )
        } catch (e: IOException) {
            Log.e("Aqim", "Cannot read the Names", e)
        } catch (e: JSONException) {
            Log.e("Aqim", "The Names file is broken", e)
        }
    }

    private companion object {
        val TITLES = listOf(
            "أتمّ وردك، رحمك الله",
            "وردك ينتظرك، بارك الله فيك",
            "نوّر ليلتك بكتاب الله",
            "أكمل وردك، زادك الله نورًا",
            "بضع دقائق مع القرآن، أعانك الله",
            "لا تقطع وردك، ثبّتك الله",
            "صفحات يسيرة ويتمّ وردك، تقبّل الله منك",
        )
    }
}

/** Counts pages as Arabic does. */
internal fun pages(count: Int): String = when {
    count == 1 -> "صفحة واحدة"
    count == 2 -> "صفحتان"
    count % 100 in 3..10 -> "$count صفحات"
    else -> "$count صفحة"
}

internal fun days(count: Int): String = when {
    count == 1 -> "يوم"
    count == 2 -> "يومين"
    count % 100 in 3..10 -> "$count أيام"
    else -> "$count يومًا"
}
