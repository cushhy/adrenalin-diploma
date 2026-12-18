// Базовая кнопка. variant: primary | danger | ghost
export default function Button({ children, variant = 'primary', loading = false, ...props }) {
  return (
    <button {...props} className={`btn btn--${variant}`} disabled={loading || props.disabled}>
      {loading ? 'Подождите…' : children}
    </button>
  );
}
