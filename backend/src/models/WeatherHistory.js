const mongoose = require('mongoose');

const weatherHistorySchema = new mongoose.Schema({
  city: {
    type: String,
    required: true
  },
  temperature: {
    type: Number,
    required: true
  },
  unit: {
    type: String,
    enum: ['C', 'F'],
    required: true
  },
  weatherCondition: {
    type: String,
    required: true
  },
  fetchedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('WeatherHistory', weatherHistorySchema);
