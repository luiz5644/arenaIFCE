import { Link } from 'react-router-dom';
import Card from '../common/Card/Card.jsx';
import SectionTitle from '../common/SectionTitle/SectionTitle.jsx';
import diferenciais from '../../data/diferenciais.js';
import localizacaoIcone from '../../assets/icone-localizacao.svg';
import equipamentosIcone from '../../assets/icone-equipamentos.svg';
import setaIcone from '../../assets/icone-seta.svg';
import './Diferenciais.css';

function Diferenciais() {
  return (
    <section className="diferenciais" id="estrutura" aria-labelledby="titulo-estrutura">
      <div className="diferenciais-container">
        <div className="diferenciais-cabecalho">
          <SectionTitle
            id="titulo-estrutura"
            selo="EXCELÊNCIA EM CADA DETALHE"
            titulo="Estrutura Completa"
            descricao="Instalações concebidas para proporcionar conforto térmico, segurança física e o máximo rendimento atlético durante o dia ou à noite."
            alinhamento="esquerda"
          />
          <span className="diferenciais-localizacao">
            <img src={localizacaoIcone} alt="" aria-hidden="true" />
            6 Quadras Climatizadas por Brisa Marinha
          </span>
        </div>

        <div className="diferenciais-grid">
          {diferenciais.map(({ id, titulo, descricao, icone, tom }) => (
            <Card
              key={id}
              titulo={titulo}
              descricao={descricao}
              icone={icone}
              variante="diferencial"
              tom={tom}
            />
          ))}
        </div>

        <div className="diferenciais-banner">
          <span className="diferenciais-banner-icone">
            <img src={equipamentosIcone} alt="" aria-hidden="true" />
          </span>
          <div>
            <strong>Equipamentos inclusos nas aulas experimentais</strong>
            <p>Fornecemos raquetes e bolas oficiais para iniciantes sem custo adicional.</p>
          </div>
          <Link to="/cadastro">
            Agendar horário
            <img src={setaIcone} alt="" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Diferenciais;
