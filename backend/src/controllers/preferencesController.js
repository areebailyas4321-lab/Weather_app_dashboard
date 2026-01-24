const UserPreferences = require('../models/UserPreferences');

// @desc    Get user preferences
// @route   GET /api/preferences/:userId
// @access  Public
const getPreferences = async (req, res) => {
  try {
    const preferences = await UserPreferences.findOne({ userId: req.params.userId });
    if (preferences) {
      res.json(preferences);
    } else {
      res.status(404).json({ message: 'Preferences not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create user preferences
// @route   POST /api/preferences
// @access  Public
const createPreferences = async (req, res) => {
  const { userId, unit, refreshTime } = req.body;

  try {
    const preferencesExists = await UserPreferences.findOne({ userId });

    if (preferencesExists) {
      return res.status(400).json({ message: 'Preferences already exist' });
    }

    const preferences = await UserPreferences.create({
      userId,
      unit,
      refreshTime
    });

    res.status(201).json(preferences);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user preferences
// @route   PUT /api/preferences/:userId
// @access  Public
const updatePreferences = async (req, res) => {
  const { unit, refreshTime } = req.body;

  try {
    const preferences = await UserPreferences.findOne({ userId: req.params.userId });

    if (preferences) {
      preferences.unit = unit || preferences.unit;
      preferences.refreshTime = refreshTime || preferences.refreshTime;

      const updatedPreferences = await preferences.save();
      res.json(updatedPreferences);
    } else {
      res.status(404).json({ message: 'Preferences not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPreferences,
  createPreferences,
  updatePreferences
};
