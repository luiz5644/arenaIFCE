export const CODIGOS_CHUVA = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82];

export const CODIGOS_TEMPESTADE = [95, 96, 99];

const CODIGOS_NEVE = [71, 73, 75, 77, 85, 86];

const DESCRICOES = {
  0: 'Céu limpo',
  1: 'Predominantemente limpo',
  2: 'Parcialmente nublado',
  3: 'Nublado',
  45: 'Neblina',
  48: 'Neblina com geada',
  51: 'Garoa leve',
  53: 'Garoa moderada',
  55: 'Garoa intensa',
  56: 'Garoa congelante leve',
  57: 'Garoa congelante intensa',
  61: 'Chuva leve',
  63: 'Chuva moderada',
  65: 'Chuva forte',
  66: 'Chuva congelante leve',
  67: 'Chuva congelante forte',
  71: 'Neve leve',
  73: 'Neve moderada',
  75: 'Neve forte',
  77: 'Grãos de neve',
  80: 'Pancadas de chuva leves',
  81: 'Pancadas de chuva moderadas',
  82: 'Pancadas de chuva fortes',
  85: 'Pancadas de neve leves',
  86: 'Pancadas de neve fortes',
  95: 'Tempestade',
  96: 'Tempestade com granizo leve',
  99: 'Tempestade com granizo forte',
};

export function descreverClima(codigo) {
  const codigoNumerico = Number(codigo);
  return DESCRICOES[codigoNumerico] ?? 'Condição não identificada';
}

export function obterGrupoClima(codigo) {
  const codigoNumerico = Number(codigo);

  if (CODIGOS_TEMPESTADE.includes(codigoNumerico)) return 'tempestade';
  if (CODIGOS_CHUVA.includes(codigoNumerico)) return 'chuva';
  if (CODIGOS_NEVE.includes(codigoNumerico)) return 'neve';
  if (codigoNumerico === 45 || codigoNumerico === 48) return 'neblina';
  if (codigoNumerico === 0 || codigoNumerico === 1) return 'limpo';
  return 'nublado';
}
