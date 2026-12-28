package com.aqim.aqim.adhan

import android.content.Context
import android.os.Looper
import androidx.test.core.app.ApplicationProvider
import java.time.Duration
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Robolectric
import org.robolectric.RobolectricTestRunner
import org.robolectric.Shadows.shadowOf
import org.robolectric.android.controller.ServiceController
import org.robolectric.annotation.Config
import org.robolectric.shadows.ShadowMediaPlayer

/** The adhan is heard to its last word, however short the prayer page is. */
@RunWith(RobolectricTestRunner::class)
@Config(sdk = [34], application = android.app.Application::class)
class AdhanServiceTest {
    private val context: Context = ApplicationProvider.getApplicationContext()
    private lateinit var service: ServiceController<AdhanService>

    @Before
    fun aRecordingOf154Seconds() {
        ShadowMediaPlayer.setMediaInfoProvider { ShadowMediaPlayer.MediaInfo(154_000, 0) }
    }

    private fun start(minutes: Int, hasPage: Boolean) {
        val now = System.currentTimeMillis()
        val intent = android.content.Intent(context, AdhanService::class.java)
            .putExtra("prayer", 1)
            .putExtra("start", now)
            .putExtra("end", now + minutes * 60_000L)
            .putExtra("test", false)
            .putExtra("page", hasPage)
        service = Robolectric.buildService(AdhanService::class.java, intent).create().startCommand(0, 1)
        after(1)
    }

    private fun after(seconds: Long) = shadowOf(Looper.getMainLooper()).idleFor(Duration.ofSeconds(seconds))

    @Test
    fun aOneMinutePageWaitsForTheAdhan() {
        start(minutes = 1, hasPage = true)
        after(100)
        assertNotNull("cut after a minute", AdhanService.current)
        after(60)
        assertNull("still there after the adhan", AdhanService.current)
    }

    @Test
    fun aLongPageOutlastsTheAdhan() {
        start(minutes = 5, hasPage = true)
        after(200)
        assertNotNull(AdhanService.current)
        after(110)
        assertNull(AdhanService.current)
    }

    @Test
    fun aNotificationEndsWithTheAdhan() {
        start(minutes = 15, hasPage = false)
        after(150)
        assertNotNull(AdhanService.current)
        after(10)
        assertNull(AdhanService.current)
    }
}
