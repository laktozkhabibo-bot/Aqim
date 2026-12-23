package com.aqim.aqim

import android.app.Activity
import android.hardware.GeomagneticField
import android.hardware.Sensor
import android.hardware.SensorEvent
import android.hardware.SensorEventListener
import android.hardware.SensorManager
import android.view.Surface
import io.flutter.plugin.common.EventChannel
import kotlin.math.abs
import kotlin.math.sqrt

/**
 * Streams [heading from true north, sensor accuracy 0..3, field error in µT, tilt].
 * Android's sensors point at magnetic north; the declination is added here.
 */
class Compass(private val activity: Activity) : EventChannel.StreamHandler, SensorEventListener {
    private val sensors = activity.getSystemService(SensorManager::class.java)
    private val magnet: Sensor? = sensors.getDefaultSensor(Sensor.TYPE_MAGNETIC_FIELD)
    private val rotation: Sensor? = sensors.getDefaultSensor(Sensor.TYPE_ROTATION_VECTOR)
        ?: sensors.getDefaultSensor(Sensor.TYPE_GEOMAGNETIC_ROTATION_VECTOR)

    private var sink: EventChannel.EventSink? = null
    private var field: GeomagneticField? = null
    private var accuracy = SensorManager.SENSOR_STATUS_ACCURACY_MEDIUM
    private var fieldError = 0f
    private var lastSent = 0L

    val isAvailable: Boolean get() = magnet != null && rotation != null

    override fun onListen(arguments: Any?, events: EventChannel.EventSink) {
        val place = arguments as? Map<*, *>
        val lat = (place?.get("lat") as? Number)?.toFloat() ?: 0f
        val lon = (place?.get("lon") as? Number)?.toFloat() ?: 0f
        field = GeomagneticField(lat, lon, 0f, System.currentTimeMillis())
        sink = events
        listOf(magnet, rotation).forEach {
            if (it != null) sensors.registerListener(this, it, SensorManager.SENSOR_DELAY_GAME)
        }
    }

    override fun onCancel(arguments: Any?) {
        sensors.unregisterListener(this)
        sink = null
    }

    override fun onAccuracyChanged(sensor: Sensor, value: Int) {
        if (sensor.type == Sensor.TYPE_MAGNETIC_FIELD) accuracy = value
    }

    override fun onSensorChanged(event: SensorEvent) {
        if (event.sensor.type == Sensor.TYPE_MAGNETIC_FIELD) {
            val (x, y, z) = event.values
            val expected = (field?.fieldStrength ?: 0f) / 1000f
            fieldError = abs(sqrt(x * x + y * y + z * z) - expected)
            return
        }
        val now = System.currentTimeMillis()
        if (now - lastSent < 33) return
        lastSent = now
        val matrix = FloatArray(9)
        SensorManager.getRotationMatrixFromVector(matrix, event.values)
        val turned = FloatArray(9)
        val (axisX, axisY) = axes()
        SensorManager.remapCoordinateSystem(matrix, axisX, axisY, turned)
        val angles = SensorManager.getOrientation(turned, FloatArray(3))
        val heading = Math.toDegrees(angles[0].toDouble()) + (field?.declination ?: 0f)
        val tilt = maxOf(abs(Math.toDegrees(angles[1].toDouble())), abs(Math.toDegrees(angles[2].toDouble())))
        sink?.success(listOf((heading + 360) % 360, accuracy, fieldError.toDouble(), tilt))
    }

    @Suppress("DEPRECATION")
    private fun axes(): Pair<Int, Int> = when (activity.windowManager.defaultDisplay.rotation) {
        Surface.ROTATION_90 -> SensorManager.AXIS_Y to SensorManager.AXIS_MINUS_X
        Surface.ROTATION_180 -> SensorManager.AXIS_MINUS_X to SensorManager.AXIS_MINUS_Y
        Surface.ROTATION_270 -> SensorManager.AXIS_MINUS_Y to SensorManager.AXIS_X
        else -> SensorManager.AXIS_X to SensorManager.AXIS_Y
    }
}
