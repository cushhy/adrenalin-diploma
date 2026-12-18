// Базовая кнопка. variant: dark | accent | danger | ghost
export default function Button({ children, variant = 'dark', loading = false, ...props }) {
  return (
    <button {...props} className={`btn btn--${variant}`} disabled={loading || props.disabled}>
      {loading ? 'Подождите…' : children}
    </button>
  );
}
