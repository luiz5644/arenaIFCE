import Card from '../common/Card/Card.jsx';
import SectionTitle from '../common/SectionTitle/SectionTitle.jsx';
import modalidades from '../../data/modalidades.js';
import './Modalidades.css';

function Modalidades() {
  return (
    <section className="modalidades" id="modalidades" aria-labelledby="titulo-modalidades">
      <div className="modalidades-container">
        <SectionTitle
          id="titulo-modalidades"
          selo="TREINO, LAZER & COMPETIÇÃO"
          titulo="Nossas Modalidades"
          descricao="Prática esportiva completa em areia especial de alta absorção de impacto, com metodologia especializada e turmas segmentadas por nível técnico."
        />

        <div className="modalidades-grid">
          {modalidades.map(({ id, nome, descricao, imagem, imagemAlt, detalhe, destaque, tom }) => (
            <Card
              key={id}
              titulo={nome}
              descricao={descricao}
              imagem={imagem}
              imagemAlt={imagemAlt}
              detalhe={detalhe}
              destaque={destaque}
              tom={tom}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Modalidades;
