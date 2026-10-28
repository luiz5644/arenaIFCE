import './Card.css';

function Card({
  titulo,
  descricao,
  imagem,
  imagemAlt = '',
  icone,
  detalhe,
  destaque,
  variante = 'modalidade',
  tom = 'laranja',
}) {
  return (
    <article className={`card card--${variante} card--${tom}`}>
      {imagem && <img className="card-imagem" src={imagem} alt={imagemAlt} />}

      {icone && (
        <div className="card-icone" aria-hidden="true">
          <img src={icone} alt="" />
        </div>
      )}

      <div className="card-conteudo">
        <h3 className="card-titulo">{titulo}</h3>
        <p className="card-descricao">{descricao}</p>
      </div>

      {detalhe && (
        <div className="card-rodape">
          <span>{detalhe}</span>
          <strong>{destaque}</strong>
        </div>
      )}
    </article>
  );
}

export default Card;
