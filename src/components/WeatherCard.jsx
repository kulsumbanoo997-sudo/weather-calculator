import React from 'react';
import { Droplets, Wind, Gauge, Eye, Sunrise, Sunset, MapPin } from 'lucide-react';
import { formatTemp, getWeatherIcon, formatTime, formatDate } from '../utils/helpers';

const WeatherCard = ({ weather, isLoading }) => {
  if (isLoading) {
    return (
      <div className="card">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="card text-center py-12">
        <p className="text-gray-500 text-lg">Search for a city to see the weather</p>
      </div>
    );
  }

  const { main, weather: weatherInfo, wind, visibility, sys } = weather;
  const currentWeather = weatherInfo[0];

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary-600" />
            {weather.name}, {weather.sys?.country || ''}
          </h2>
          <p className="text-gray-600 text-sm mt-1">{formatDate(weather.dt)}</p>
        </div>
        <img
          src={getWeatherIcon(currentWeather.icon)}
          alt={currentWeather.description || 'weather icon'}
          className="w-20 h-20"
        />
      </div>

      <div className="text-center my-6">
        <div className="text-6xl font-bold text-gray-800 mb-2">
          {formatTemp(main.temp)}
        </div>
        <p className="text-xl text-gray-600 capitalize">
          {currentWeather.description}
        </p>
        <div className="flex items-center justify-center gap-4 mt-2 text-sm text-gray-500">
          <span>Feels like {formatTemp(main.feels_like)}</span>
          <span>•</span>
          <span>High: {formatTemp(main.temp_max)}</span>
          <span>•</span>
          <span>Low: {formatTemp(main.temp_min)}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <Droplets className="w-5 h-5 text-blue-500" />
          <div>
            <p className="text-xs text-gray-500">Humidity</p>
            <p className="text-sm font-semibold text-gray-800">{main.humidity}%</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Wind className="w-5 h-5 text-gray-500" />
          <div>
            <p className="text-xs text-gray-500">Wind Speed</p>
            <p className="text-sm font-semibold text-gray-800">{wind?.speed?.toFixed(1) || 0} m/s</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Gauge className="w-5 h-5 text-purple-500" />
          <div>
            <p className="text-xs text-gray-500">Pressure</p>
            <p className="text-sm font-semibold text-gray-800">{main.pressure} hPa</p>
          </div>
        </div>

        {visibility && (
          <div className="flex items-center gap-2">
            <Eye className="w-5 h-5 text-indigo-500" />
            <div>
              <p className="text-xs text-gray-500">Visibility</p>
              <p className="text-sm font-semibold text-gray-800">
                {(visibility / 1000).toFixed(1)} km
              </p>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2">
          <Sunrise className="w-5 h-5 text-yellow-500" />
          <div>
            <p className="text-xs text-gray-500">Sunrise</p>
            <p className="text-sm font-semibold text-gray-800">
              {formatTime(sys.sunrise)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Sunset className="w-5 h-5 text-orange-500" />
          <div>
            <p className="text-xs text-gray-500">Sunset</p>
            <p className="text-sm font-semibold text-gray-800">
              {formatTime(sys.sunset)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;

