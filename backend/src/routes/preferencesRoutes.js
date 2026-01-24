const express = require('express');
const router = express.Router();
const {
  getPreferences,
  createPreferences,
  updatePreferences
} = require('../controllers/preferencesController');

router.route('/').post(createPreferences);
router.route('/:userId').get(getPreferences).put(updatePreferences);

module.exports = router;
