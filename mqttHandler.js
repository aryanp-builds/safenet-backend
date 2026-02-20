const mqtt = require('mqtt');
const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

const client = mqtt.connect(process.env.MQTT_BROKER);

client.on('connect', () => {
  console.log('✅ MQTT Connected');
  client.subscribe('industrial/sensors');
});

client.on('message', async (topic, message) => {
  try {
    const data = JSON.parse(message.toString());
    console.log('📡 Sensor Data Received:', data);

    // Insert into Supabase
    const { error } = await supabase
      .from('sensor_data')
      .insert([
        {
          temperature: data.temperature,
          humidity: data.humidity,
          gas: data.gas,
          flame: data.flame,
          danger: data.danger,
        }
      ]);

    if (error) throw error;

    // Send to Flutter app via WebSocket
    global.io.emit('newSensorData', data);

    // If danger detected
    if (data.danger) {
      console.log('🚨 DANGER DETECTED!');
      global.io.emit('dangerAlert', {
        message: 'Danger detected at factory floor!',
        data: data
      });
    }

  } catch (err) {
    console.error('❌ Error:', err.message);
  }
});

module.exports = client;