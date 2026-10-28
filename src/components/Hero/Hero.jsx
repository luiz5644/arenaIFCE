import Button from '../common/Button/Button.jsx';
import arenaHero from '../../assets/arena-hero.png';
import solIcone from '../../assets/icone-sol.svg';
import seloIcone from '../../assets/icone-selo.svg';
import './Hero.css';

function Hero() {
  const estatisticas = [
    { valor: '6', rotulo: 'Quadras Oficiais', cor: 'laranja' },
    { valor: '100%', rotulo: 'Areia Tratada', cor: 'azul' },
    { valor: '06h-23h', rotulo: 'Funcionamento', cor: 'escuro' },
  ];

  return (
    <section className="hero" aria-labelledby="hero-titulo">
      <div className="hero-container">
        <div className="hero-conteudo">
          <span className="hero-selo">
            <img src={solIcone} alt="" aria-hidden="true" />
            COMPLEXO ESPORTIVO LITORÂNEO
          </span>

          <h1 id="hero-titulo">Viva a energia do esporte na areia ao pôr do sol</h1>
          <p className="hero-descricao">
            A Arena Sunset oferece quadras profissionais, ambiente acolhedor para toda a família e
            a melhor estrutura de beach sports da região.
          </p>

          <div className="hero-acoes">
            <Button href="#estrutura" variante="secundario">Conheça a Arena</Button>
            <Button href="#modalidades" variante="suave">Explorar Modalidades</Button>
          </div>

          <div className="hero-estatisticas">
            {estatisticas.map(({ valor, rotulo, cor }) => (
              <div className="hero-estatistica" key={rotulo}>
                <strong className={`hero-estatistica-valor hero-estatistica-valor--${cor}`}>{valor}</strong>
                <span>{rotulo}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-imagem-container">
          <img
            className="hero-imagem"
            src={arenaHero}
            alt="Quadras de areia profissionais da Arena Sunset ao pôr do sol"
          />
          <div className="hero-imagem-selo">
            <img src={seloIcone} alt="" aria-hidden="true" />
            <div>
              <strong>Padrão de Competição Internacional</strong>
              <span>Homologado para torneios estaduais e nacionais</span>
            </div>
            <small>AO VIVO</small>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
