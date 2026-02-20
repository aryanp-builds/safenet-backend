const mqtt = require('mqtt');
const client = mqtt.connect('mqtt://broker.hivemq.com');

client.on('connect', () => {
  console.log('Test client connected to MQTT');
  
  const testData = {
    temperature: 42.3,
    humidity: 55,
    gas: 380,
    flame: false,
    danger: true
  };
  
  client.publish('industrial/sensors', JSON.stringify(testData));
  console.log('Test message published');
  
  setTimeout(() => {
    client.end();
    process.exit(0);
  }, 1000);
});