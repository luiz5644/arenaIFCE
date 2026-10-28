import './SectionTitle.css';

function SectionTitle({ selo, titulo, descricao, alinhamento = 'centro', id }) {
  return (
    <div className={`section-title section-title--${alinhamento}`}>
      <span className="section-title-selo">{selo}</span>
      <h2 className="section-title-titulo" id={id}>{titulo}</h2>
      <p className="section-title-descricao">{descricao}</p>
    </div>
  );
}

export default SectionTitle;
