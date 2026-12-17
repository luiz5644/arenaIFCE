import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import SectionTitle from '../components/common/SectionTitle/SectionTitle.jsx';
import Button from '../components/common/Button/Button.jsx';
import FeedbackMessage from '../components/common/FeedbackMessage/FeedbackMessage.jsx';
import {
  ARENA_LOCALIZACAO,
  OPEN_METEO_PARAMS,
  OPEN_METEO_URL,
  gerarRecomendacaoEsportiva,
  obterDescricaoClima,
} from '../config/apiConfig.js';
import solIcone from '../assets/icone-sol.svg';
import localizacaoIcone from '../assets/icone-localizacao.svg';
import setaIcone from '../assets/icone-seta.svg';
import './ClimaPage.css';

function classificarNivelVento(velocidadeVento) {
  if (velocidadeVento >= 32) {
    return 'Vento forte';
  }
  if (velocidadeVento >= 20) {
    return 'Vento moderado';
  }
  return 'Brisa leve e estável';
}

function ClimaPage() {
  const [clima, setClima] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  async function requisitarDadosClimaticos() {
    const resposta = await axios.get(OPEN_METEO_URL, {
      params: OPEN_METEO_PARAMS,
      timeout: 10000,
    });

    const dadosAtuais = resposta.data?.current;

    if (!dadosAtuais) {
      throw new Error('Dados meteorológicos indisponíveis na resposta da API.');
    }

    const temperatura = dadosAtuais.temperature_2m;
    const sensacaoTermica = dadosAtuais.apparent_temperature;
    const velocidadeVento = dadosAtuais.wind_speed_10m;
    const umidade = dadosAtuais.relative_humidity_2m;
    const codigoClima = dadosAtuais.weather_code;

    return {
      temperatura,
      sensacaoTermica,
      velocidadeVento,
      umidade,
      codigoClima,
      descricaoClima: obterDescricaoClima(codigoClima),
      nivelVento: classificarNivelVento(velocidadeVento),
      recomendacao: gerarRecomendacaoEsportiva({
        temperatura,
        velocidadeVento,
        codigoClima,
      }),
      atualizadoEm: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
  }

  async function atualizarCondicoesClimaticas() {
    setCarregando(true);
    setErro('');

    try {
      const dadosFormatados = await requisitarDadosClimaticos();
      setClima(dadosFormatados);
    } catch {
      setErro(
        'Não foi possível consultar a previsão meteorológica no momento. Verifique sua conexão e tente novamente.'
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    let ativo = true;

    async function buscarClimaInicial() {
      try {
        const dadosFormatados = await requisitarDadosClimaticos();
        if (ativo) {
          setClima(dadosFormatados);
          setErro('');
        }
      } catch {
        if (ativo) {
          setErro(
            'Não foi possível consultar a previsão meteorológica no momento. Verifique sua conexão e tente novamente.'
          );
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    buscarClimaInicial();

    return () => {
      ativo = false;
    };
  }, []);

  return (
    <section className="clima-secao" aria-labelledby="titulo-clima">
      <div className="clima-container">
        <SectionTitle
          id="titulo-clima"
          selo="CONDIÇÕES EM TEMPO REAL"
          titulo="Clima para Jogos na Areia"
          descricao="Dados meteorológicos atualizados da orla para planejar partidas de Beach Tennis, Vôlei de Praia e Futevôlei com mais segurança e desempenho."
        />

        <div className="clima-barra-info">
          <div className="clima-localizacao">
            <img src={localizacaoIcone} alt="" aria-hidden="true" />
            <span>
              <strong>{ARENA_LOCALIZACAO.nome}</strong> · {ARENA_LOCALIZACAO.cidade}
              {clima ? ` · Atualizado às ${clima.atualizadoEm}` : ''}
            </span>
          </div>

          <Button
            type="button"
            variante="suave"
            onClick={atualizarCondicoesClimaticas}
            disabled={carregando}
          >
            {carregando ? 'Atualizando...' : 'Atualizar previsão'}
          </Button>
        </div>

        {erro && (
          <div className="clima-estado-erro">
            <FeedbackMessage tipo="erro" mensagem={erro} />
            <Button type="button" variante="primario" onClick={atualizarCondicoesClimaticas}>
              Tentar novamente
            </Button>
          </div>
        )}

        {carregando && !clima && !erro && (
          <div className="clima-carregando" role="status" aria-live="polite">
            <span className="clima-spinner" aria-hidden="true" />
            <p>Consultando condições climáticas atuais via Open-Meteo...</p>
          </div>
        )}

        {clima && (
          <div className="clima-conteudo">
            <article
              className={`clima-recomendacao clima-recomendacao--${clima.recomendacao.nivel}`}
              aria-live="polite"
            >
              <div className="clima-recomendacao-cabecalho">
                <span className="clima-recomendacao-selo">
                  <img src={solIcone} alt="" aria-hidden="true" />
                  {clima.recomendacao.selo}
                </span>
                <span className="clima-recomendacao-fonte">Fonte: Open-Meteo</span>
              </div>

              <h3 className="clima-recomendacao-titulo">{clima.recomendacao.titulo}</h3>
              <p className="clima-recomendacao-texto">{clima.recomendacao.mensagem}</p>
              <p className="clima-recomendacao-quadra">{clima.recomendacao.dicaQuadra}</p>
            </article>

            <div className="clima-metricas-grid">
              <article className="card clima-metrica-card">
                <span className="clima-metrica-rotulo">Temperatura Atual</span>
                <strong className="clima-metrica-valor clima-metrica-valor--laranja">
                  {clima.temperatura} °C
                </strong>
                <p className="clima-metrica-detalhe">
                  Sensação térmica de {clima.sensacaoTermica} °C na areia
                </p>
              </article>

              <article className="card clima-metrica-card">
                <span className="clima-metrica-rotulo">Velocidade do Vento</span>
                <strong className="clima-metrica-valor clima-metrica-valor--azul">
                  {clima.velocidadeVento} km/h
                </strong>
                <p className="clima-metrica-detalhe">{clima.nivelVento}</p>
              </article>

              <article className="card clima-metrica-card">
                <span className="clima-metrica-rotulo">Tempo & Umidade</span>
                <strong className="clima-metrica-valor clima-metrica-valor--texto">
                  {clima.descricaoClima}
                </strong>
                <p className="clima-metrica-detalhe">
                  Umidade relativa do ar em {clima.umidade}%
                </p>
              </article>
            </div>

            <div className="clima-cta-banner">
              <div className="clima-cta-texto">
                <strong>Quer aproveitar o clima de hoje nas nossas quadras?</strong>
                <p>
                  Faça seu cadastro para agendar uma aula experimental gratuita na modalidade de
                  sua preferência.
                </p>
              </div>
              <Link className="clima-cta-link" to="/cadastro">
                Ir para o cadastro
                <img src={setaIcone} alt="" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default ClimaPage;
