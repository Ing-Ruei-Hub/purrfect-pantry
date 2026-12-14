import './FormField.css';

function FormField({ id, label, isRequired = false, hint, error, children }) {
  return (
    <div className="form-field">
      <label className="form-field__label" htmlFor={id}>
        {label}{' '}
        {isRequired ? (
          <span className="form-field__required">(required)</span>
        ) : (
          <span className="form-field__optional">(optional)</span>
        )}
      </label>
      {children}
      {hint && <p className="form-field__hint" id={`${id}-hint`}>{hint}</p>}
      {error && <p className="form-field__error" id={`${id}-error`}>Error: {error}</p>}
    </div>
  );
}

export default FormField;
