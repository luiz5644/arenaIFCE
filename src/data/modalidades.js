import beachTennisImagem from '../assets/modalidade-beach-tennis.png';
import voleiPraiaImagem from '../assets/modalidade-volei-praia.png';
import futevoleiImagem from '../assets/modalidade-futevolei.png';

const modalidades = [
  {
    id: 'beach-tennis',
    nome: 'Beach Tennis',
    descricao: 'Aulas do iniciante ao avançado, torneios regulares e locação de quadras com raquetes de alta performance.',
    imagem: beachTennisImagem,
    imagemAlt: 'Raquetes e bolas de Beach Tennis na areia da Arena Sunset',
    detalhe: 'Grade semanal ativa',
    destaque: '12 Turmas',
    tom: 'laranja',
  },
  {
    id: 'volei-de-praia',
    nome: 'Vôlei de Praia',
    descricao: 'Treinamento funcional e tático em duplas ou quartetos com areia nivelada e padrão oficial.',
    imagem: voleiPraiaImagem,
    imagemAlt: 'Quadra de Vôlei de Praia da Arena Sunset',
    detalhe: 'Redes regulamentares',
    destaque: '8 Turmas',
    tom: 'azul',
  },
  {
    id: 'futevolei',
    nome: 'Futevôlei',
    descricao: 'Fundamentos de passe, ataque e recepção para todos os níveis com professores especializados.',
    imagem: futevoleiImagem,
    imagemAlt: 'Bola e jogadores de Futevôlei na Arena Sunset',
    detalhe: 'Instrutores certificados',
    destaque: '10 Turmas',
    tom: 'azul',
  },
];

export default modalidades;
