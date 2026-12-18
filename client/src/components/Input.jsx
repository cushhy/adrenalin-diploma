// Базовое поле ввода: подпись + поле + текст ошибки.
// as="textarea" — многострочное поле.
export default function Input({ label, error, as = 'input', ...props }) {
  const Field = as;

  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <Field className={`field__input ${error ? 'field__input--error' : ''}`} {...props} />
      {error && <span className="field__error">{error}</span>}
    </label>
  );
}
