import React from 'react';
import { formatDate, formatTemp, getWeatherIcon } from '../utils/helpers';

const ForecastCard = ({ forecast, isLoading }) => {
  if (isLoading) {
    return (
      <div className="card">
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!forecast || !forecast.list) {
    return null;
  }

  const dailyForecasts = [];
  const seenDays = new Set();

  forecast.list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const dayKey = date.toDateString();
    const hour = date.getHours();
    
    if (!seenDays.has(dayKey) && hour >= 11 && hour <= 15) {
      seenDays.add(dayKey);
      dailyForecasts.push(item);
    }
  });

  const next5Days = dailyForecasts.slice(0, 5);

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-800 mb-4">5-Day Forecast</h3>
      <div className="space-y-3">
        {next5Days.map((item, index) => {
          const { main, weather, dt } = item;
          const weatherInfo = weather[0];

          return (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1">
                <img
                  src={getWeatherIcon(weatherInfo.icon)}
                  alt={weatherInfo.description}
                  className="w-12 h-12"
                />
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">
                    {index === 0 ? 'Today' : formatDate(dt)}
                  </p>
                  <p className="text-sm text-gray-600 capitalize">
                    {weatherInfo.description}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-gray-800">{formatTemp(main.temp)}</p>
                <p className="text-xs text-gray-500">
                  {formatTemp(main.temp_max)} / {formatTemp(main.temp_min)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastCard;

