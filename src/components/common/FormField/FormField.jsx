import './FormField.css';

function FormField({ id, label, invalido = false, mensagemErro, idErro, ...inputProps }) {
  return (
    <div className="campo-grupo">
      <label htmlFor={id} className="campo-label">
        {label}
      </label>
      <input
        id={id}
        className={`campo-input ${invalido ? 'campo-input--invalido' : ''}`}
        aria-invalid={invalido}
        aria-describedby={invalido ? idErro : undefined}
        {...inputProps}
      />
      {invalido && (
        <p className="campo-erro" id={idErro} role="alert">
          {mensagemErro}
        </p>
      )}
    </div>
  );
}

export default FormField;
