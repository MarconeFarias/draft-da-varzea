export default function CustomButton({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  isLoading = false,
  className = '',
  style = {},
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled || isLoading}
      style={style}
    >
      {isLoading ? 'Processando...' : children}
    </button>
  );
}