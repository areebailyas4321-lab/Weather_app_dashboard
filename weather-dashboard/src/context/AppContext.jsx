import { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [unit, setUnit] = useState('K'); // K for Kelvin (default API), C for Celsius, F for Fahrenheit
  const [refreshTime, setRefreshTime] = useState(null);

  // Weather State
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [groupedForecast, setGroupedForecast] = useState([]);
  const [city, setCity] = useState('Karachi');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Navigation State
  const [activeTab, setActiveTab] = useState('home');
  const [userCity, setUserCity] = useState('');
  return (
    <AppContext.Provider value={{
      unit, setUnit,
      refreshTime, setRefreshTime,
      weatherData, setWeatherData,
      forecastData, setForecastData,
      groupedForecast, setGroupedForecast,
      city, setCity,
      userCity, setUserCity,
      loading, setLoading,
      error, setError,
      activeTab, setActiveTab
    }}>
      {children}
    </AppContext.Provider >
  );
};
