const axios = require('axios');
const WeatherHistory = require('../models/WeatherHistory');
const UserPreferences = require('../models/UserPreferences');
const { kelvinToCelsius, kelvinToFahrenheit } = require('../utils/temperature');

// @desc    Fetch weather for a city
// @route   GET /api/weather
// @access  Public
const getWeather = async (req, res) => {
  const { city, userId } = req.query;

  if (!city) {
    return res.status(400).json({ message: 'City is required' });
  }

  try {
    // 1. Fetch from external API
    const apiKey = process.env.WEATHER_API_KEY;
    const url = `${process.env.WEATHER_API_URL}?q=${city}&appid=${apiKey}`;
    
    const response = await axios.get(url);
    const data = response.data;
    
    const tempKelvin = data.main.temp;
    const weatherCondition = data.weather[0].main;

    // 2. Determine User Unit
    let unit = 'C';
    if (userId) {
      const preferences = await UserPreferences.findOne({ userId });
      if (preferences) {
        unit = preferences.unit;
      }
    }

    // 3. Convert Temperature
    let tempFinal = tempKelvin;
    
    if (unit === 'C') {
        tempFinal = kelvinToCelsius(tempKelvin);
    } else if (unit === 'F') {
        tempFinal = kelvinToFahrenheit(tempKelvin);
    }
    
    // Round to 2 decimals
    tempFinal = Math.round(tempFinal * 100) / 100;

    // 4. Save to History
    await WeatherHistory.create({
      city: data.name,
      temperature: tempFinal,
      unit: unit,
      weatherCondition: weatherCondition
    });

    res.json({
      city: data.name,
      temperature: tempFinal,
      unit: unit,
      weatherCondition: weatherCondition,
      fetchedAt: new Date(),
      raw: data // Return raw OWM data for frontend processing
    });

  } catch (error) {
    console.error(error);
    if (error.response) {
       return res.status(error.response.status).json({ message: error.response.data.message });
    }
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get weather history for a city
// @route   GET /api/weather/history/:city
// @access  Public
const getWeatherHistory = async (req, res) => {
  const { city } = req.params;

  try {
    const history = await WeatherHistory.find({ city: { $regex: new RegExp(city, "i") } })
      .sort({ fetchedAt: -1 })
      .limit(10);

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getWeather,
  getWeatherHistory
};
