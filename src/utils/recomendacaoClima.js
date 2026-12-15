import { CODIGOS_CHUVA, CODIGOS_TEMPESTADE } from './clima.js';

export const LIMITE_VENTO_ATENCAO = 20;
export const LIMITE_VENTO_PERIGO = 30;
export const LIMITE_CALOR = 35;

export const NIVEL_IDEAL = 'ideal';
export const NIVEL_ATENCAO = 'atencao';
export const NIVEL_PERIGO = 'perigo';

export function gerarRecomendacao({ temperatura, vento, codigoClima }) {
  const temperaturaNum = Number(temperatura);
  const ventoNum = Number(vento);
  const codigoNum = Number(codigoClima);

  const temTempestade = CODIGOS_TEMPESTADE.includes(codigoNum);
  const temChuva = CODIGOS_CHUVA.includes(codigoNum);
  const ventoForte = ventoNum >= LIMITE_VENTO_PERIGO;
  const ventoModerado = ventoNum >= LIMITE_VENTO_ATENCAO && ventoNum < LIMITE_VENTO_PERIGO;

  if (ventoForte || temTempestade) {
    return {
      nivel: NIVEL_PERIGO,
      titulo: 'Condições não recomendadas',
      mensagem:
        'Ventos acima de 30 km/h ou risco de tempestade na região. Por segurança, remarque seu treino e evite a areia até o tempo melhorar.',
    };
  }

  if (ventoModerado || temChuva) {
    return {
      nivel: NIVEL_ATENCAO,
      titulo: 'Atenção: ventos fortes/chuva, jogue com cautela',
      mensagem:
        'Ventos entre 20 e 29 km/h ou chuva prevista. Reduza a intensidade do jogo, proteja os equipamentos e mantenha a cautela.',
    };
  }

  if (temperaturaNum >= LIMITE_CALOR) {
    return {
      nivel: NIVEL_ATENCAO,
      titulo: 'Atenção: calor intenso na areia',
      mensagem:
        'Temperatura a partir de 35 °C. Hidrate-se antes, durante e depois do jogo e evite os horários de pico de calor.',
    };
  }

  return {
    nivel: NIVEL_IDEAL,
    titulo: 'Condições ideais para a prática esportiva',
    mensagem:
      'Clima agradável e vento dentro do limite seguro. Aproveite a quadra e mantenha a hidratação em dia.',
  };
}
