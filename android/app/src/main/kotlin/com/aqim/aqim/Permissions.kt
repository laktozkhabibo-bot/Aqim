package com.aqim.aqim

import android.Manifest
import android.annotation.SuppressLint
import android.app.Activity
import android.app.AlarmManager
import android.app.NotificationManager
import android.content.ActivityNotFoundException
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.PowerManager
import android.provider.Settings
import android.util.Log
import androidx.core.app.NotificationManagerCompat

/** What the adhan page needs from the system, and the settings page for each. */
class Permissions(private val activity: Activity) {
    private val notifications = activity.getSystemService(NotificationManager::class.java)

    fun status(): Map<String, Any> = mapOf(
        "notifications" to NotificationManagerCompat.from(activity).areNotificationsEnabled(),
        "overlay" to Settings.canDrawOverlays(activity),
        "exact" to (Build.VERSION.SDK_INT < 31 ||
            activity.getSystemService(AlarmManager::class.java).canScheduleExactAlarms()),
        "fullScreen" to (Build.VERSION.SDK_INT < 34 || notifications.canUseFullScreenIntent()),
        "battery" to activity.getSystemService(PowerManager::class.java)
            .isIgnoringBatteryOptimizations(activity.packageName),
        "dnd" to notifications.isNotificationPolicyAccessGranted,
        "maker" to Build.MANUFACTURER.lowercase(),
    )

    @SuppressLint("BatteryLife")
    fun request(name: String) {
        val app = Uri.parse("package:${activity.packageName}")
        when (name) {
            "notifications" -> requestNotifications()
            "overlay" -> open(Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, app))
            "exact" -> if (Build.VERSION.SDK_INT >= 31) {
                open(Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, app))
            }
            "fullScreen" -> if (Build.VERSION.SDK_INT >= 34) {
                open(Intent(Settings.ACTION_MANAGE_APP_USE_FULL_SCREEN_INTENT, app))
            }
            // The store's build may not ask directly, so it opens the system's list instead.
            "battery" -> if (holds(Manifest.permission.REQUEST_IGNORE_BATTERY_OPTIMIZATIONS)) {
                open(Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, app))
            } else {
                open(Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS))
            }
            "dnd" -> open(Intent(Settings.ACTION_NOTIFICATION_POLICY_ACCESS_SETTINGS))
            else -> open(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, app))
        }
    }

    private fun holds(permission: String) =
        activity.checkSelfPermission(permission) == PackageManager.PERMISSION_GRANTED

    private fun requestNotifications() {
        val canAsk = Build.VERSION.SDK_INT >= 33 && !askedNotifications
        askedNotifications = true
        if (canAsk) {
            activity.requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), 11)
        } else {
            open(
                Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                    .putExtra(Settings.EXTRA_APP_PACKAGE, activity.packageName),
            )
        }
    }

    private fun open(intent: Intent) {
        try {
            activity.startActivity(intent)
        } catch (e: ActivityNotFoundException) {
            Log.w("Aqim", "No settings page for ${intent.action}", e)
            activity.startActivity(
                Intent(
                    Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                    Uri.parse("package:${activity.packageName}"),
                ),
            )
        }
    }

    private companion object {
        var askedNotifications = false
    }
}
