const VARIANTS = {
  primary:
    'bg-signal-500 text-white hover:bg-signal-600 shadow-[0_1px_0_rgba(255,255,255,0.15)_inset] hover:shadow-glow',
  secondary:
    'bg-transparent text-primary border border-hair hover:bg-surface-2',
  ghost: 'bg-transparent text-secondary hover:text-primary hover:bg-surface-2',
  danger: 'bg-transparent text-toxic-500 border border-toxic-500/30 hover:bg-toxic-500/10',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  className = '',
  type = 'button',
  title,
}) {
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      type={type}
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`focus-ring rounded-lg font-medium transition-all duration-200 ease-out
        active:scale-[0.97] disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100
        ${VARIANTS[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}
