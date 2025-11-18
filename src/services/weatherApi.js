import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || '';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: 'metric',
  },
});

export const getCurrentWeather = async (cityName) => {
  try {
    const res = await api.get('/weather', {
      params: { q: cityName },
    });
    return res.data;
  } catch (err) {
    if (err.response?.status === 404) {
      throw new Error('city not found');
    }
    throw new Error('failed to get weather');
  }
};

export const getCurrentWeatherByCoords = async (lat, lon) => {
  try {
    const res = await api.get('/weather', {
      params: { lat, lon },
    });
    return res.data;
  } catch (err) {
    throw new Error('failed to get weather');
  }
};

export const getForecast = async (cityName) => {
  try {
    const res = await api.get('/forecast', {
      params: { q: cityName },
    });
    return res.data;
  } catch (err) {
    if (err.response?.status === 404) {
      throw new Error('city not found');
    }
    throw new Error('failed to get forecast');
  }
};

export const getForecastByCoords = async (lat, lon) => {
  try {
    const res = await api.get('/forecast', {
      params: { lat, lon },
    });
    return res.data;
  } catch (err) {
    throw new Error('failed to get forecast');
  }
};

export const searchCities = async (query) => {
  try {
    const res = await axios.get('https://api.openweathermap.org/geo/1.0/direct', {
      params: {
        q: query,
        limit: 5,
        appid: API_KEY,
      },
    });
    return res.data;
  } catch (err) {
    console.log('search error:', err);
    throw new Error('search failed');
  }
};

