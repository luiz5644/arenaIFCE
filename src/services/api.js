import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.open-meteo.com/v1',
  timeout: 10000,
  headers: {
    Accept: 'application/json',
  },
});

export default api;
