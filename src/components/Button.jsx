// Reusable Button component.
// `variant` controls the visual style; `as` lets it render as a react-router
// Link (for internal navigation) or a plain <button> (for actions like booking)
import { Link } from 'react-router-dom';

export default function Button({
  children,
  variant = 'primary',
  as = 'button',
  to,
  onClick,
  type = 'button',
  className = '',
  disabled,
  ...props
}) {
  const variantClass = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    ghost: 'btn-ghost',
  }[variant];

  const classes = `${variantClass} ${className}`;

  if (as === 'link') {
    return (
      <Link to={to} className={classes} onClick={onClick} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
