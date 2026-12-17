export const OPEN_METEO_URL = 'https://api.open-meteo.com/v1/forecast';

export const ARENA_LOCALIZACAO = {
  nome: 'Arena Sunset — Beira Mar',
  cidade: 'Fortaleza, CE',
  latitude: -3.7266,
  longitude: -38.4975,
};

export const OPEN_METEO_PARAMS = {
  latitude: ARENA_LOCALIZACAO.latitude,
  longitude: ARENA_LOCALIZACAO.longitude,
  current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
  timezone: 'America/Fortaleza',
};

const DESCRICOES_CLIMA_WMO = {
  0: 'Céu limpo',
  1: 'Predominantemente limpo',
  2: 'Parcialmente nublado',
  3: 'Nublado',
  45: 'Neblina leve',
  48: 'Neblina intensa',
  51: 'Garoa leve',
  53: 'Garoa moderada',
  55: 'Garoa intensa',
  61: 'Chuva leve',
  63: 'Chuva moderada',
  65: 'Chuva forte',
  80: 'Pancadas leves de chuva',
  81: 'Pancadas moderadas de chuva',
  82: 'Pancadas fortes de chuva',
  95: 'Tempestade com trovoadas',
};

export function obterDescricaoClima(codigoClima) {
  return DESCRICOES_CLIMA_WMO[codigoClima] ?? 'Condição variável';
}

export function gerarRecomendacaoEsportiva({ temperatura, velocidadeVento, codigoClima }) {
  const temChuva = codigoClima >= 51;
  const ventoForte = velocidadeVento >= 32;
  const ventoModerado = velocidadeVento >= 20;
  const calorIntenso = temperatura >= 32;

  if (temChuva || ventoForte) {
    return {
      nivel: 'alerta',
      selo: 'Atenção às Quadras',
      titulo: temChuva
        ? 'Chuva na região — verifique o status dos jogos'
        : 'Ventos muito fortes para partidas ao ar livre',
      mensagem: temChuva
        ? 'Há registro de precipitação na orla. Recomendamos confirmar com a recepção da arena antes de iniciar partidas de Beach Tennis ou Vôlei de Praia.'
        : 'As rajadas de vento acima de 32 km/h alteram significativamente a trajetória da bola. Considere reagendar treinos técnicos.',
      dicaQuadra: 'Acompanhe as atualizações em tempo real ou entre em contato com a arena.',
    };
  }

  if (ventoModerado || calorIntenso) {
    return {
      nivel: 'atencao',
      selo: 'Cuidado Recomendado',
      titulo: ventoModerado
        ? 'Vento moderado a forte — ajuste sua estratégia'
        : 'Calor intenso — hidratação redobrada em quadra',
      mensagem: ventoModerado
        ? 'O vento na faixa de 20 a 31 km/h pode influenciar lobs e saques no Beach Tennis e no Vôlei de Praia. Prefira jogadas mais baixas e firmes.'
        : 'Com temperatura elevada, faça pausas frequentes entre os sets, utilize protetor solar e mantenha a hidratação no lounge da arena.',
      dicaQuadra: 'Quadras abertas normalmente com recomendação de atenção aos atletas.',
    };
  }

  return {
    nivel: 'ideal',
    selo: 'Condições Ideais',
    titulo: 'Clima excelente para esportes de areia',
    mensagem:
      'Temperatura agradável e vento equilibrado favorecem o controle da bola em todas as modalidades: Beach Tennis, Vôlei de Praia e Futevôlei.',
    dicaQuadra: 'Todas as 6 quadras oficiais liberadas em plena condição de jogo.',
  };
}
