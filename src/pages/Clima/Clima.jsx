import { useEffect, useState } from 'react';
import SectionTitle from '../../components/common/SectionTitle/SectionTitle.jsx';
import Button from '../../components/common/Button/Button.jsx';
import { buscarClima } from '../../services/clima.js';
import { descreverClima, obterGrupoClima } from '../../utils/clima.js';
import { gerarRecomendacao } from '../../utils/recomendacaoClima.js';
import arena from '../../config/arena.js';
import localizacaoIcone from '../../assets/icone-localizacao.svg';
import './Clima.css';

const MENSAGEM_ERRO =
  'Não foi possível consultar as condições climáticas agora. Verifique sua conexão e tente novamente.';

function formatarHorario(valor) {
  if (!valor) return '';

  const [data, hora] = valor.split('T');
  if (!data || !hora) return valor;

  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano} às ${hora}`;
}

function IconeTermometro() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
    </svg>
  );
}

function IconeVento() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9.59 4.59A2 2 0 1 1 11 8H2" />
      <path d="M12.59 19.41A2 2 0 1 0 14 16H2" />
      <path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2" />
    </svg>
  );
}

function IconeClima({ grupo }) {
  const props = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  if (grupo === 'limpo') {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="4" />
        <line x1="12" y1="2" x2="12" y2="4" />
        <line x1="12" y1="20" x2="12" y2="22" />
        <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
        <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
        <line x1="2" y1="12" x2="4" y2="12" />
        <line x1="20" y1="12" x2="22" y2="12" />
        <line x1="4.93" y1="19.07" x2="6.34" y2="17.66" />
        <line x1="17.66" y1="6.34" x2="19.07" y2="4.93" />
      </svg>
    );
  }

  if (grupo === 'chuva') {
    return (
      <svg {...props}>
        <path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9" />
        <line x1="8" y1="19" x2="8" y2="21" />
        <line x1="12" y1="19" x2="12" y2="21" />
        <line x1="16" y1="19" x2="16" y2="21" />
      </svg>
    );
  }

  if (grupo === 'tempestade') {
    return (
      <svg {...props}>
        <path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9" />
        <polyline points="13 12 11 16 14 16 12 20" />
      </svg>
    );
  }

  if (grupo === 'neve') {
    return (
      <svg {...props}>
        <path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9" />
        <line x1="8" y1="19" x2="8.01" y2="19" />
        <line x1="12" y1="21" x2="12.01" y2="21" />
        <line x1="16" y1="19" x2="16.01" y2="19" />
      </svg>
    );
  }

  if (grupo === 'neblina') {
    return (
      <svg {...props}>
        <line x1="3" y1="8" x2="21" y2="8" />
        <line x1="5" y1="12" x2="19" y2="12" />
        <line x1="3" y1="16" x2="21" y2="16" />
      </svg>
    );
  }

  return (
    <svg {...props}>
      <path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9" />
    </svg>
  );
}

function IconeRecomendacao({ nivel }) {
  if (nivel === 'ideal') {
    return (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="8 12.5 11 15.5 16 9.5" />
      </svg>
    );
  }

  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function Clima() {
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [atualizacao, setAtualizacao] = useState(0);

  useEffect(() => {
    let ativo = true;

    async function carregarClima() {
      try {
        const resposta = await buscarClima();
        if (ativo) {
          setDados(resposta);
        }
      } catch (falha) {
        console.error('Falha ao consultar a Open-Meteo:', falha);
        if (ativo) {
          setDados(null);
          setErro(MENSAGEM_ERRO);
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarClima();

    return () => {
      ativo = false;
    };
  }, [atualizacao]);

  function atualizarClima() {
    setCarregando(true);
    setErro('');
    setAtualizacao((valorAtual) => valorAtual + 1);
  }

  const atual = dados?.current;
  const temperatura = Number(atual?.temperature_2m);
  const vento = Number(atual?.wind_speed_10m);
  const codigoClima = atual?.weather_code;
  const descricao = descreverClima(codigoClima);
  const grupoClima = obterGrupoClima(codigoClima);
  const recomendacao = atual ? gerarRecomendacao({ temperatura, vento, codigoClima }) : null;
  const horarioLeitura = formatarHorario(atual?.time);

  return (
    <section className="clima" aria-labelledby="titulo-clima">
      <div className="clima-container">
        <div className="clima-cabecalho">
          <SectionTitle
            id="titulo-clima"
            selo="CONDIÇÕES DA ARENA"
            titulo="Clima na Arena"
            descricao={`Dados em tempo real da Open-Meteo para ${arena.cidade} - ${arena.estado}. Confira antes de sair de casa.`}
            alinhamento="esquerda"
          />

          <Button
            variante="primario"
            className="clima-botao-atualizar"
            onClick={atualizarClima}
            disabled={carregando}
          >
            {carregando ? 'Atualizando...' : 'Atualizar'}
          </Button>
        </div>

        <div className="clima-localizacao">
          <img src={localizacaoIcone} alt="" aria-hidden="true" />
          <span>
            {arena.cidade} - {arena.estado}
          </span>
          {horarioLeitura && <span className="clima-leitura">Leitura de {horarioLeitura}</span>}
        </div>

        {carregando && (
          <div className="clima-estado" role="status" aria-live="polite">
            <span className="clima-spinner" aria-hidden="true" />
            <p>Consultando as condições climáticas...</p>
          </div>
        )}

        {!carregando && erro && (
          <div className="clima-estado clima-estado--erro" role="alert">
            <span className="clima-estado-icone" aria-hidden="true">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </span>
            <p>{erro}</p>
            <Button variante="suave" onClick={atualizarClima}>
              Tentar novamente
            </Button>
          </div>
        )}

        {!carregando && !erro && atual && recomendacao && (
          <>
            <div className="clima-cards">
              <article className="clima-card">
                <span className="clima-card-icone clima-card-icone--laranja" aria-hidden="true">
                  <IconeTermometro />
                </span>
                <span className="clima-card-rotulo">Temperatura atual</span>
                <strong className="clima-card-valor">{Math.round(temperatura)} °C</strong>
                <span className="clima-card-detalhe">Medida a 2 m do solo</span>
              </article>

              <article className="clima-card">
                <span className="clima-card-icone clima-card-icone--azul" aria-hidden="true">
                  <IconeVento />
                </span>
                <span className="clima-card-rotulo">Velocidade do vento</span>
                <strong className="clima-card-valor">{Math.round(vento)} km/h</strong>
                <span className="clima-card-detalhe">Vento a 10 m de altura</span>
              </article>

              <article className="clima-card">
                <span className="clima-card-icone clima-card-icone--azul" aria-hidden="true">
                  <IconeClima grupo={grupoClima} />
                </span>
                <span className="clima-card-rotulo">Condição do céu</span>
                <strong className="clima-card-valor clima-card-valor--texto">{descricao}</strong>
                <span className="clima-card-detalhe">Código WMO {codigoClima}</span>
              </article>
            </div>

            <div
              className={`clima-recomendacao clima-recomendacao--${recomendacao.nivel}`}
              role="status"
              aria-live="polite"
            >
              <span className="clima-recomendacao-icone" aria-hidden="true">
                <IconeRecomendacao nivel={recomendacao.nivel} />
              </span>
              <div className="clima-recomendacao-texto">
                <span className="clima-recomendacao-selo">RECOMENDAÇÃO AO ATLETA</span>
                <strong>{recomendacao.titulo}</strong>
                <p>{recomendacao.mensagem}</p>
              </div>
            </div>

            <p className="clima-fonte">
              Dados fornecidos por Open-Meteo · coordenadas {arena.latitude}, {arena.longitude}
            </p>
          </>
        )}
      </div>
    </section>
  );
}

export default Clima;
