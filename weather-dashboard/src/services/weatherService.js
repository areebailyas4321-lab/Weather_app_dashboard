const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
// Base URL for OpenWeatherMap 2.5 API
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
export const getWeatherType = (condition) => {
    const conditionLower = condition.toLowerCase();

    if (conditionLower.includes('clear') ||
        conditionLower.includes('sunny')) {
        return 'sunny';
    }

    if (conditionLower.includes('thunderstorm')) {
        return 'thunderstorm';
    }

    if (conditionLower.includes('drizzle')) {
        return 'drizzle';
    }

    if (conditionLower.includes('rain')) {
        return 'rainy';
    }

    if (conditionLower.includes('snow')) {
        return 'snowy';
    }

    if (conditionLower.includes('mist')) {
        return 'mist';
    }

    if (conditionLower.includes('fog')) {
        return 'fog';
    }

    if (conditionLower.includes('haze')) {
        return 'haze';
    }

    if (conditionLower.includes('smoke')) {
        return 'smoke';
    }

    if (conditionLower.includes('cloud')) {
        return 'cloudy';
    }

    return 'cloudy';
};
const getWeatherIcon = (condition) => {
    const conditionLower = condition.toLowerCase();

    if (conditionLower.includes('clear') || conditionLower.includes('sunny')) {
        return '☀️';
    }
    if (conditionLower.includes('cloud')) {
        return '☁️';
    }
    if (conditionLower.includes('rain') || conditionLower.includes('drizzle')) {
        return '🌧️';
    }
    if (conditionLower.includes('thunderstorm')) {
        return '⛈️';
    }
    if (conditionLower.includes('snow')) {
        return '❄️';
    }
    if (conditionLower.includes('mist') || conditionLower.includes('fog')) {
        return '🌫️';
    }

    return '🌤️';
};

export const fetchWeatherData = async (city) => {
    try {
        // Use backend API
        const userId = localStorage.getItem('weather_userId') || 'guest';
        
        const response = await fetch(
            `/api/weather?city=${city}&userId=${userId}`
        );

        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('City not found');
            }
            throw new Error('Failed to fetch weather data');
        }

        const backendData = await response.json();
        const data = backendData.raw;

        return {
            city: data.name,
            country: data.sys.country,
            coordinates: data.coord,
            temperature: Math.round(data.main.temp * 10) / 10,
            feelsLike: Math.round(data.main.feels_like * 10) / 10,
            tempMin: Math.round(data.main.temp_min * 10) / 10,
            tempMax: Math.round(data.main.temp_max * 10) / 10,
            pressure: data.main.pressure,
            seaLevel: data.main.sea_level,
            grndLevel: data.main.grnd_level,
            condition: data.weather[0].main,
            description: data.weather[0].description,
            humidity: data.main.humidity,
            windSpeed: Math.round(data.wind.speed * 3.6),
            windDirection: data.wind.deg,
            windGust: data.wind.gust ? Math.round(data.wind.gust * 3.6) : null,
            visibility: data.visibility / 1000, 
            clouds: data.clouds.all,
            sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            icon: getWeatherIcon(data.weather[0].main),
            timestamp: new Date().toLocaleTimeString()
        };
    } catch (error) {
        console.error('Weather API Error:', error);
        throw error;
    }
};

export const fetchForecastData = async (city) => {
    try {
        const response = await fetch(
            `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}`
        );

        if (!response.ok) {
            throw new Error('Failed to fetch forecast data');
        }

        const data = await response.json();
        return data.list.map(item => ({
            day: new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
            
            time: new Date(item.dt * 1000).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true }),
            temp: Math.round(item.main.temp * 10) / 10,
            icon: getWeatherIcon(item.weather[0].main),
            condition: item.weather[0].main,
            description: item.weather[0].description
        }));

    } catch (error) {
        console.error('Forecast API Error:', error);
        return null;
    }
};
