import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

const Forecast = ({ data }) => {
    const { unit } = useContext(AppContext);

    if (!data || data.length === 0) {
        return null; 
    }

    const convertTemp = (temp) => {
        if (unit === 'K') return temp.toFixed(1);
        if (unit === 'C') return (temp - 273.15).toFixed(1);
        return ((temp - 273.15) * 9 / 5 + 32).toFixed(1);
    };

    return (
        <div className="forecast-container">
            <h3 className="forecast-title">5-Day Hourly Forecast</h3>
            <div className="forecast-scroll">
                {data.map((item, index) => (
                    <div key={index} className="forecast-item">
                        <p className="forecast-time">{item.time}</p>
                        <p className="forecast-day">{item.day}</p>
                        <div className="forecast-icon">{item.icon}</div>
                        <p className="forecast-temp">
                            {convertTemp(item.temp)}°{unit}
                        </p>
                        <p className="forecast-desc">{item.condition}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Forecast;
