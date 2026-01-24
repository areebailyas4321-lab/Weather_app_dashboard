const mongoose = require('mongoose');

const userPreferencesSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true
  },
  unit: {
    type: String,
    enum: ['C', 'F'],
    default: 'C'
  },
  refreshTime: {
    type: Number,
    enum: [5, 10, 30],
    default: 5
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('UserPreferences', userPreferencesSchema);
