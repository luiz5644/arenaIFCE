import Hero from '../../components/Hero/Hero.jsx';
import Modalidades from '../../components/Modalidades/Modalidades.jsx';
import Diferenciais from '../../components/Diferenciais/Diferenciais.jsx';
import Button from '../../components/common/Button/Button.jsx';
import './Home.css';

function Home() {
  return (
    <>
      <Hero />
      <Modalidades />
      <Diferenciais />

      <section className="home-clima" aria-labelledby="titulo-home-clima">
        <div className="home-clima-container">
          <span className="home-clima-icone" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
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
          </span>

          <div className="home-clima-texto">
            <span className="home-clima-selo">PLANEJE SEU TREINO</span>
            <h2 id="titulo-home-clima">Como está o clima na arena hoje?</h2>
            <p>
              Consulte temperatura, vento e a recomendação do dia antes de sair de casa.
            </p>
          </div>

          <Button to="/clima" variante="primario">
            Ver condições climáticas
          </Button>
        </div>
      </section>
    </>
  );
}

export default Home;
