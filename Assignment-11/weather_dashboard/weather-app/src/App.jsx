import React, { useState, useEffect } from 'react';
import { 
  Search, Loader2, CloudRain, Sun, Cloud, 
  Wind, Droplets, MapPin, Thermometer, CloudLightning, CloudSnow 
} from 'lucide-react';
import './App.css';

// Map WMO Weather codes to readable conditions and icons
function getWeatherDetails(code, isDay = 1) {
  const iconProps = { size: 72, color: isDay ? "#fbbf24" : "#94a3b8" };
  
  if (code === 0) return { 
    label: 'Clear sky', 
    icon: isDay ? <Sun size={72} color="#fbbf24" fill="#fbbf24" /> : <Sun size={72} color="#94a3b8" /> 
  };
  if (code === 1 || code === 2 || code === 3) return { 
    label: 'Partly cloudy', 
    icon: <Cloud size={72} color="#e2e8f0" fill={code > 1 ? "#e2e8f0" : "transparent"} /> 
  };
  if (code >= 45 && code <= 48) return { 
    label: 'Foggy', 
    icon: <Cloud size={72} color="#94a3b8" /> 
  };
  if (code >= 51 && code <= 67) return { 
    label: 'Rain', 
    icon: <CloudRain size={72} color="#60a5fa" /> 
  };
  if (code >= 71 && code <= 77) return { 
    label: 'Snow', 
    icon: <CloudSnow size={72} color="#e2e8f0" /> 
  };
  if (code >= 80 && code <= 82) return { 
    label: 'Showers', 
    icon: <CloudRain size={72} color="#3b82f6" /> 
  };
  if (code >= 95 && code <= 99) return { 
    label: 'Thunderstorms', 
    icon: <CloudLightning size={72} color="#818cf8" /> 
  };
  return { 
    label: 'Unknown', 
    icon: <Sun {...iconProps} /> 
  };
}

// Convert date to readable day name
function getDayName(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

function App() {
  const [searchQuery, setSearchQuery] = useState('London');
  const [inputValue, setInputValue] = useState('London');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [weatherData, setWeatherData] = useState(null);

  useEffect(() => {
    fetchWeather(searchQuery);
  }, [searchQuery]);

  const fetchWeather = async (city) => {
    if (!city.trim()) return;
    
    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      // 1. Get coordinates for the city
      const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
      if (!geoRes.ok) throw new Error('Failed to fetch location data');
      
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(`City "${city}" not found. Please check spelling.`);
      }

      const location = geoData.results[0];
      
      // 2. Fetch weather using coordinates
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
      );
      
      if (!weatherRes.ok) throw new Error('Failed to fetch weather data');
      
      const parsedWeather = await weatherRes.json();
      
      setWeatherData({
        locationName: `${location.name}${location.country ? `, ${location.country}` : ''}`,
        current: parsedWeather.current,
        daily: parsedWeather.daily
      });
      
    } catch (err) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setSearchQuery(inputValue);
    }
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>Nimbus Dashboard</h1>
        <p>Premium open-source weather intelligence</p>
      </div>

      <form onSubmit={handleSearch} className="search-container">
        <Search className="search-icon" size={20} />
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Search for a city..."
          className="search-input"
        />
        <button type="submit" className="search-button" disabled={loading}>
          Search
        </button>
      </form>

      <div className="glass-card">
        {loading && (
          <div className="state-container">
            <Loader2 size={48} className="loader" />
            <p>Gathering atmospheric data...</p>
          </div>
        )}

        {error && (
          <div className="state-container">
            <div className="error-text">{error}</div>
            <p style={{color: 'var(--text-secondary)'}}>Please try searching for another location.</p>
          </div>
        )}

        {!loading && !error && weatherData && (
          <div className="weather-content fade-in">
            <div className="weather-main">
              <div className="weather-info">
                <div className="location">
                  <MapPin size={20} color="var(--accent)" />
                  {weatherData.locationName}
                </div>
                <h2 className="temperature">
                  {Math.round(weatherData.current.temperature_2m)}°C
                </h2>
                <p className="condition">
                  {getWeatherDetails(weatherData.current.weather_code, weatherData.current.is_day).label}
                </p>
              </div>
              
              <div className="weather-icon-wrapper">
                {getWeatherDetails(weatherData.current.weather_code, weatherData.current.is_day).icon}
              </div>
            </div>

            <div className="weather-stats">
              <div className="stat-card">
                <div className="stat-icon"><Thermometer size={24} /></div>
                <div className="stat-details">
                  <span className="stat-label">Feels Like</span>
                  <span className="stat-value">{Math.round(weatherData.current.apparent_temperature)}°C</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon"><Droplets size={24} /></div>
                <div className="stat-details">
                  <span className="stat-label">Humidity</span>
                  <span className="stat-value">{weatherData.current.relative_humidity_2m}%</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon"><Wind size={24} /></div>
                <div className="stat-details">
                  <span className="stat-label">Wind</span>
                  <span className="stat-value">{weatherData.current.wind_speed_10m} km/h</span>
                </div>
              </div>
              
              <div className="stat-card">
                <div className="stat-icon"><CloudRain size={24} /></div>
                <div className="stat-details">
                  <span className="stat-label">Precipitation</span>
                  <span className="stat-value">{weatherData.current.precipitation} mm</span>
                </div>
              </div>
            </div>

            {weatherData.daily && weatherData.daily.time && (
              <div className="forecast">
                <h3>7-Day Forecast</h3>
                <div className="forecast-grid">
                  {weatherData.daily.time.slice(0, 7).map((time, index) => {
                    // Start from next day if it's past
                    if (index === 0) return null; // Skip today

                    const code = weatherData.daily.weather_code[index];
                    const minMatch = weatherData.daily.temperature_2m_min[index];
                    const maxMatch = weatherData.daily.temperature_2m_max[index];
                    const { icon } = getWeatherDetails(code, 1);
                    
                    return (
                      <div className="forecast-item" key={time}>
                        <div className="day">{getDayName(time)}</div>
                        <div className="icon">
                          {React.cloneElement(icon, { size: 36 })}
                        </div>
                        <div className="temp">
                          {Math.round(maxMatch)}°
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
