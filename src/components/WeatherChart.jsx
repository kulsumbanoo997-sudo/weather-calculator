import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatTime, formatTemp } from '../utils/helpers';

const WeatherChart = ({ forecast, isLoading }) => {
  if (isLoading) {
    return (
      <div className="card">
        <div className="animate-pulse h-64 bg-gray-200 rounded"></div>
      </div>
    );
  }

  if (!forecast || !forecast.list || forecast.list.length === 0) {
    return null;
  }

  const hourlyData = forecast.list.slice(0, 8).map((item) => ({
    time: formatTime(item.dt),
    temperature: Math.round(item.main.temp),
    feelsLike: Math.round(item.main.feels_like),
  }));

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-800 mb-4">24-Hour Temperature Forecast</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={hourlyData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="time" 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#6b7280"
            label={{ value: 'Temp (°C)', angle: -90, position: 'insideLeft' }}
            style={{ fontSize: '12px' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: '#3b82f6', r: 4 }}
            name="Temperature"
          />
          <Line
            type="monotone"
            dataKey="feelsLike"
            stroke="#8b5cf6"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: '#8b5cf6', r: 4 }}
            name="Feels Like"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeatherChart;

