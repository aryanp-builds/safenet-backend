const mongoose = require('mongoose');

const SensorDataSchema = new mongoose.Schema({
  temperature: Number,
  humidity: Number,
  gas: Number,
  flame: Boolean,
  danger: Boolean,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SensorData', SensorDataSchema);
