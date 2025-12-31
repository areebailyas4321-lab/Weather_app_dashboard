import { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { fetchWeatherData, fetchForecastData, getWeatherType } from '../services/weatherService';
import WeatherCard from './WeatherCard';
import Forecast from './Forecast';
import Settings from './Settings';
import WeatherGraph from './WeatherGraph';
import DaySelector from './DaySelector';


const WeatherDashboard = () => {
    const {
        unit,
        refreshTime,
        weatherData, setWeatherData,
        forecastData, setForecastData,
        groupedForecast, setGroupedForecast,
        city, setCity,
        userCity, setUserCity,
        loading, setLoading,
        error, setError,
        activeTab
    } = useContext(AppContext);

    const [selectedDayIndex, setSelectedDayIndex] = useState(0); 

    const loadWeatherData = async (cityName) => {
        setLoading(true);
        setError('');
        setSelectedDayIndex(0);

        try {
            const data = await fetchWeatherData(cityName);
            setWeatherData(data);

            if (data) {
                const forecast = await fetchForecastData(cityName);
                setForecastData(forecast);


                if (forecast) {
                    const grouped = [];
                    let currentDay = null;
                    let currentGroup = [];

                    forecast.forEach(item => {
                        if (item.day !== currentDay) {
                            if (currentGroup.length > 0) {
                                grouped.push({ day: currentDay, data: currentGroup });
                            }
                            currentDay = item.day;
                            currentGroup = [item];
                        } else {
                            currentGroup.push(item);
                        }
                    })
                    if (currentGroup.length > 0) {
                        grouped.push({ day: currentDay, data: currentGroup });
                    }
                    setGroupedForecast(grouped);
                }
            }
        } catch (err) {
            setError('City not found. Try cities from around the world: Karachi, London, Paris, Tokyo, New York, etc.');
            setWeatherData(null);
            setForecastData(null);
            setGroupedForecast([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (city && city.trim()) {
            loadWeatherData(city);
        }
    }, [city]);
    useEffect(() => {
        if (!city.trim() || !weatherData || !refreshTime) return;

        const interval = setInterval(() => {
            loadWeatherData(city);
        }, refreshTime * 1000);

        return () => clearInterval(interval);
    }, [refreshTime, city, weatherData]);

    useEffect(() => {
        if (weatherData?.condition) {
            const weatherType = getWeatherType(weatherData.condition);
            document.body.className = `weather-${weatherType}`;
        }
        return () => {
            document.body.className = '';
        };
    }, [weatherData]);

    const handleSearch = (e) => {
        e.preventDefault();
        const searchCity = e.target.elements.cityInput.value.trim();
        if (searchCity) {
            setCity(searchCity);
            setUserCity(searchCity);
        }
    };

    const showContent = activeTab !== 'dashboard' || (city && city.trim() !== '');

    return (
        <div className="dashboard">
            <div className="dashboard-header" id="home">
                <h1>🌤️ Weather Dashboard</h1>
                <p className="subtitle">Real-time weather updates with auto-refresh</p>
            </div>

            
            <div className="dashboard-content">
                <div className="main-section" id="dashboard">
                    
                    {activeTab !== 'home' && (
                        <form onSubmit={handleSearch} className="search-form">
                            <input
                                type="text"
                                name="cityInput"
                                placeholder="Search city... (e.g., London, Paris, Tokyo)"
                                className="search-input"
                                defaultValue={activeTab === 'dashboard' ? city : ''}
                            />
                            <button type="submit" className="search-btn">
                                🔍 Search
                            </button>
                        </form>
                    )}

                    {/* Loading & Error */}
                    {loading && (
                        <div className="loading">
                            <div className="spinner"></div>
                            <p>Loading weather data...</p>
                        </div>
                    )}

                    {error && !loading && (
                        <div className="error">
                            <span>⚠️</span>
                            <p>{error}</p>
                        </div>
                    )}

                    {/* Weather Content - Only show if allowed */}
                    {showContent && !loading && !error && groupedForecast.length > 0 && groupedForecast[selectedDayIndex] && (
                        <WeatherCard data={weatherData} />
                    )}
                </div>

                {/* Sidebar - DaySelector and Graph */}
                {showContent && !loading && !error && groupedForecast.length > 0 && (
                    <div className="sidebar" id="settings">
                        <DaySelector
                            days={groupedForecast.map(g => g.day)}
                            selectedDayIndex={selectedDayIndex}
                            onSelectDay={setSelectedDayIndex}
                        />

                        {/* Render Graph for Selected Day - Moved here */}
                        <div className="sidebar-graph" style={{ marginTop: '2rem' }}>
                            <WeatherGraph data={groupedForecast[selectedDayIndex].data} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default WeatherDashboard;
