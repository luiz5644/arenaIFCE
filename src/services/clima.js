import api from './api.js';
import arena from '../config/arena.js';

export async function buscarClima() {
  const { data } = await api.get('/forecast', {
    params: {
      latitude: arena.latitude,
      longitude: arena.longitude,
      current: 'temperature_2m,wind_speed_10m,weather_code',
      timezone: arena.fusoHorario,
    },
  });

  return data;
}
