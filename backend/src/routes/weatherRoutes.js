const express = require('express');
const router = express.Router();
const {
  getWeather,
  getWeatherHistory
} = require('../controllers/weatherController');

router.route('/').get(getWeather);
router.route('/history/:city').get(getWeatherHistory);

module.exports = router;
