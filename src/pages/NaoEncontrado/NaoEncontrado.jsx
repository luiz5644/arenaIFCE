import Button from '../../components/common/Button/Button.jsx';
import './NaoEncontrado.css';

function NaoEncontrado() {
  return (
    <section className="nao-encontrado" aria-labelledby="titulo-404">
      <div className="nao-encontrado-container">
        <span className="nao-encontrado-codigo" aria-hidden="true">
          404
        </span>
        <h1 id="titulo-404">Página não encontrada</h1>
        <p>
          O endereço que você tentou acessar não existe ou foi movido. Volte ao início e continue
          navegando pela arena.
        </p>
        <Button to="/" variante="primario">
          Voltar ao início
        </Button>
      </div>
    </section>
  );
}

export default NaoEncontrado;
