package com.aqim.aqim.day

import android.content.Context
import android.util.Log
import com.aqim.aqim.adhan.AlarmStore
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.util.Calendar
import java.util.Locale
import org.json.JSONArray
import org.json.JSONException
import org.json.JSONObject

/** What the Flutter side saves; read here because reminders come when it is not running. */
private fun saved(context: Context, key: String): String? =
    context.getSharedPreferences("FlutterSharedPreferences", Context.MODE_PRIVATE).getString("flutter.$key", null)

/** The reader's own wird, from lib/data/reading.dart. */
class Wird private constructor(private val json: JSONObject) {
    fun leftToday(): Int {
        val now = Calendar.getInstance()
        val key = String.format(
            Locale.ROOT, "%d-%02d-%02d",
            now.get(Calendar.YEAR), now.get(Calendar.MONTH) + 1, now.get(Calendar.DAY_OF_MONTH),
        )
        val read = json.getJSONObject("days").optJSONArray(key) ?: JSONArray()
        val pages = (0 until read.length()).map { read.getInt(it) }
        val surah = json.optJSONObject("surah")
        val mine = if (surah == null) pages else pages.filter { it in surah.getInt("from")..surah.getInt("upTo") }
        return json.getInt("target") - mine.size
    }

    companion object {
        /** Null until the reader has chosen a wird or joined a session. */
        fun read(context: Context): Wird? = try {
            val json = saved(context, "reading")?.let(::JSONObject)
            val sits = saved(context, "majalis")?.let { JSONArray(it).length() > 0 } ?: false
            if (json != null && (sits || json.optBoolean("hasChosen"))) Wird(json) else null
        } catch (e: JSONException) {
            Log.e("Aqim", "Cannot read the wird", e)
            null
        }
    }
}

/**
 * Asks each session how its members are doing, and says so when one has not read
 * for [ABSENT_DAYS] days or more, or when a friend sent me a kind word.
 */
class Friends(private val context: Context) {
    private val store = AlarmStore(context)

    fun look() {
        val seats = try {
            JSONArray(saved(context, "majalis") ?: return)
        } catch (e: JSONException) {
            Log.e("Aqim", "Cannot read the sessions", e)
            return
        }
        var isReached = true
        for (i in 0 until seats.length()) {
            try {
                val seat = seats.getJSONObject(i)
                val session = fetch(seat) ?: continue
                tellAbsent(seat, session)
                tellCheers(seat, session)
            } catch (e: IOException) {
                Log.w("Aqim", "No answer from the sessions", e)
                isReached = false
                break
            } catch (e: JSONException) {
                Log.e("Aqim", "A session answered in another form", e)
            }
        }
        val tries = if (store.told(TRIES_DAY) == today()) store.told(TRIES) else 0
        if (!isReached && tries < MOST_TRIES) {
            store.tell(TRIES_DAY, today())
            store.tell(TRIES, tries + 1)
            Reminders.retryFriends(context)
        }
    }

    /** Null when the seat is no longer mine; the app sorts that out when it opens. */
    private fun fetch(seat: JSONObject): JSONObject? {
        val link = URL("$BASE/${seat.getString("code")}").openConnection() as HttpURLConnection
        try {
            link.connectTimeout = 6_000
            link.readTimeout = 6_000
            link.setRequestProperty("authorization", "Bearer ${seat.getString("id")}.${seat.getString("token")}")
            link.setRequestProperty("user-agent", "aqim")
            if (link.responseCode >= 500) throw IOException("The server answered ${link.responseCode}")
            if (link.responseCode != 200) return null
            return JSONObject(link.inputStream.bufferedReader().readText())
        } finally {
            link.disconnect()
        }
    }

    private fun tellAbsent(seat: JSONObject, session: JSONObject) {
        val code = seat.getString("code")
        val members = session.getJSONArray("members")
        val absent = (0 until members.length()).map { members.getJSONObject(it) }
            .filter { it.getString("id") != seat.getString("id") && !it.getBoolean("hidden") }
            .mapNotNull { member ->
                val away = daysAway(member)
                val note = "absent:$code:${member.getString("id")}"
                // Every other day, and only while it can still help.
                if (away !in ABSENT_DAYS..LONGEST_DAYS || today() - store.told(note) < EVERY_DAYS) return@mapNotNull null
                store.tell(note, today())
                member.getString("name") to away
            }
        if (absent.isEmpty()) return
        val (title, call) = CALLS[(today() % CALLS.size).toInt()]
        val (name, away) = absent.first()
        val who = if (absent.size == 1) {
            "انقطع ورد $name منذ ${days(away)}"
        } else {
            "انقطع ورد ${absent.joinToString("، ") { it.first }}"
        }
        Reminders.notify(
            context, 1_000 + (code.hashCode() and 0xFFFF), Reminders.Channel.FRIENDS,
            title, "$who في «${session.getString("name")}». $call", "session:$code",
        )
    }

    private fun daysAway(member: JSONObject): Int {
        val read = member.getJSONObject("days")
        val last = read.keys().asSequence().filter { read.getInt(it) > 0 }.maxOfOrNull { it.toLong() }
        return (today() - (last ?: today(member.getLong("joinedAt")))).toInt()
    }

    private fun tellCheers(seat: JSONObject, session: JSONObject) {
        val code = seat.getString("code")
        val now = session.getLong("serverTime")
        val seenInApp = context.getSharedPreferences("FlutterSharedPreferences", Context.MODE_PRIVATE)
            .getLong("flutter.seen_$code", 0)
        val since = maxOf(store.told("cheers:$code"), seenInApp, now - 2 * 86_400_000L)
        store.tell("cheers:$code", now)
        val news = session.getJSONArray("events")
        val mine = (0 until news.length()).map { news.getJSONObject(it) }.filter {
            it.getString("kind") == "cheer" && it.optString("to") == seat.getString("id") && it.getLong("at") > since
        }
        if (mine.isEmpty()) return
        Reminders.notify(
            context, 70_000 + (code.hashCode() and 0xFFFF), Reminders.Channel.FRIENDS,
            "كلمة طيبة من رفقائك",
            mine.joinToString("\n") { "${it.getString("name")}: ${CHEERS.getOrElse(it.getInt("phrase")) { CHEERS[0] }}" },
            "session:$code",
        )
    }

    private companion object {
        const val BASE = "https://aqim-wird.meysarasalem.workers.dev/v1/sessions"
        const val ABSENT_DAYS = 2
        const val LONGEST_DAYS = 14
        const val EVERY_DAYS = 2
        const val MOST_TRIES = 3
        const val TRIES = "tries"
        const val TRIES_DAY = "triesDay"
        val CALLS = listOf(
            "شجّعوا رفيقكم" to "كلمة طيبة منكم قد تعيده إلى ورده.",
            "خذوا بيده" to "أرسلوا له دعاءً، ولا تتركوه وحده.",
            "تعاونوا على البر والتقوى" to "ذكّروه برفق، فأنتم أهل بيت واحد في القرآن.",
            "رفيقكم يحتاج إليكم" to "اسألوا عنه وادعوا له.",
        )

        /** Same order as cheerPhrases in lib/data/majlis_api.dart. */
        val CHEERS = listOf(
            "تقبّل الله منك",
            "بارك الله فيك",
            "زادك الله نورًا",
            "ثبّتك الله",
            "نفتقدك في الجلسة",
            "هلمّ نتمّ وردنا معًا",
            "أعانك الله على وردك",
            "عد إلينا، حفظك الله",
            "تعاونّا على البر والتقوى",
        )
    }
}
