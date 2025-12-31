import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const WeatherCard = ({ data }) => {
    const { unit } = useContext(AppContext);

    if (!data) {
        return (
            <div className="weather-card">
                <p className="no-data">Search for a city to see weather data</p>
            </div>
        );
    }


    const convertTemp = (temp) => {
        if (unit === 'K') return temp.toFixed(1);
        if (unit === 'C') return (temp - 273.15).toFixed(1);
        return ((temp - 273.15) * 9 / 5 + 32).toFixed(1);
    };

    const displayTemp = convertTemp(data.temperature);
    const displayFeelsLike = convertTemp(data.feelsLike);
    const displayMin = convertTemp(data.tempMin);
    const displayMax = convertTemp(data.tempMax);

    return (
        <div className="weather-card">
            <div className="weather-header">
                <div className="city-info">
                    <h2>{data.city}</h2>
                    <p className="country">{data.country}</p>
                    <p className="coords" style={{ fontSize: '0.8rem', opacity: 0.7 }}>
                        {data.coordinates.lat.toFixed(2)}°N, {data.coordinates.lon.toFixed(2)}°E
                    </p>
                </div>
                <div className="weather-icon">{data.icon}</div>
            </div>

            <div className="temperature">
                <span className="temp-value">{displayTemp}</span>
                <span className="temp-unit">°{unit}</span>
            </div>

            <p className="condition">{data.condition} <span style={{ fontSize: '1rem', opacity: 0.8 }}>({data.description})</span></p>

            <div className="weather-details">
                <div className="detail-item">
                    <span className="detail-icon">🌡️</span>
                    <div>
                        <p className="detail-label">Feels Like</p>
                        <p className="detail-value">{displayFeelsLike}°{unit}</p>
                    </div>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">📉</span>
                    <div>
                        <p className="detail-label">Min / Max</p>
                        <p className="detail-value">{displayMin}° / {displayMax}°</p>
                    </div>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">💧</span>
                    <div>
                        <p className="detail-label">Humidity</p>
                        <p className="detail-value">{data.humidity}%</p>
                    </div>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">🧭</span>
                    <div>
                        <p className="detail-label">Wind</p>
                        <p className="detail-value">{data.windSpeed} km/h {data.windDirection ? `(${data.windDirection}°)` : ''}</p>
                    </div>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">⏲️</span>
                    <div>
                        <p className="detail-label">Pressure</p>
                        <p className="detail-value">{data.pressure} hPa</p>
                    </div>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">👁️</span>
                    <div>
                        <p className="detail-label">Visibility</p>
                        <p className="detail-value">{data.visibility} km</p>
                    </div>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">☁️</span>
                    <div>
                        <p className="detail-label">Cloudiness</p>
                        <p className="detail-value">{data.clouds}%</p>
                    </div>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">🌅</span>
                    <div>
                        <p className="detail-label">Sunrise</p>
                        <p className="detail-value">{data.sunrise}</p>
                    </div>
                </div>
                <div className="detail-item">
                    <span className="detail-icon">🌇</span>
                    <div>
                        <p className="detail-label">Sunset</p>
                        <p className="detail-value">{data.sunset}</p>
                    </div>
                </div>
            </div>

            {data.timestamp && (
                <p className="timestamp">Last updated: {data.timestamp}</p>
            )}
        </div>
    );
};

export default WeatherCard;
