import { memo } from 'react';
import { Loader2 } from 'lucide-react';

export const Button = memo(function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  loading = false,
  disabled = false,
  ariaLabel,
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      aria-label={ariaLabel}
    >
      {loading ? <Loader2 size={16} className="spin" aria-hidden /> : null}
      {children}
    </button>
  );
});