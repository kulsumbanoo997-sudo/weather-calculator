import React, { useState, useEffect } from 'react';
import { Heart, AlertCircle } from 'lucide-react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastCard from './components/ForecastCard';
import WeatherChart from './components/WeatherChart';
import FavoritesList from './components/FavoritesList';
import { getCurrentWeather, getCurrentWeatherByCoords, getForecast, getForecastByCoords } from './services/weatherApi';

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [favs, setFavs] = useState([]);
  const [city, setCity] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('favs');
    if (saved) {
      try {
        setFavs(JSON.parse(saved));
      } catch (e) {
        console.log('error');
      }
    }
  }, []);

  useEffect(() => {
    if (favs.length > 0) {
      localStorage.setItem('favs', JSON.stringify(favs));
    } else {
      localStorage.removeItem('favs');
    }
  }, [favs]);

  const getWeather = async (cityName, lat, lon) => {
    setLoading(true);
    setError(null);

    try {
      let data;
      let forecast;

      if (lat && lon) {
        data = await getCurrentWeatherByCoords(lat, lon);
        forecast = await getForecastByCoords(lat, lon);
      } else {
        data = await getCurrentWeather(cityName);
        forecast = await getForecast(cityName);
      }

      setWeather(data);
      setForecast(forecast);
      setCity(data.name);
    } catch (err) {
      setError(err.message || 'something went wrong');
      setWeather(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (cityName) => {
    setCity(cityName);
    getWeather(cityName);
  };

  const handleLocation = () => {
    if (!navigator.geolocation) {
      setError('browser doesnt support location');
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        await getWeather(null, lat, lon);
      },
      (err) => {
        console.log('location error:', err);
        setError('couldnt get location, try searching instead');
        setLoading(false);
      }
    );
  };

  const toggleFav = () => {
    if (!weather) return;

    const cityName = weather.name;
    if (favs.includes(cityName)) {
      setFavs(favs.filter((c) => c !== cityName));
    } else {
      setFavs([...favs, cityName]);
    }
  };

  const selectFav = (cityName) => {
    handleSearch(cityName);
  };

  const removeFav = (cityName) => {
    setFavs(favs.filter((c) => c !== cityName));
  };

  const isFav = weather && favs.includes(weather.name);

  return (
    <div className="min-h-screen py-8 px-4" style={{ backgroundColor: '#f0f9ff' }}>
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Weather App
          </h1>
          <p className="text-gray-600">check the weather anywhere</p>
        </header>

        <div className="mb-6">
          <SearchBar
            onCitySelect={handleSearch}
            onLocationClick={handleLocation}
            isLoading={loading}
          />
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-red-700">
            <AlertCircle className="w-5 h-5" />
            <p>{error}</p>
          </div>
        )}

        {favs.length > 0 && (
          <div className="mb-6">
            <FavoritesList
              favorites={favs}
              onFavoriteSelect={selectFav}
              onRemoveFavorite={removeFav}
            />
          </div>
        )}

        {weather && (
          <div className="mb-6 flex justify-end">
            <button
              onClick={toggleFav}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                isFav
                  ? 'bg-red-500 text-white hover:bg-red-600'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
              {isFav ? 'Remove' : 'Add to Favorites'}
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="lg:col-span-2">
            <WeatherCard weather={weather} isLoading={loading} />
          </div>

          <div>
            <ForecastCard forecast={forecast} isLoading={loading} />
          </div>

          <div>
            <WeatherChart forecast={forecast} isLoading={loading} />
          </div>
        </div>

        <footer className="mt-12 text-center text-gray-600 text-sm">
          <p>made with React & OpenWeatherMap API</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

