// Базовый выпадающий список — в пару к Input
export default function Select({ label, options, error, ...props }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <select className={`field__input ${error ? 'field__input--error' : ''}`} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="field__error">{error}</span>}
    </label>
  );
}
