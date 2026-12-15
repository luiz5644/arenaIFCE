import { Link } from 'react-router-dom';
import './Button.css';

function Button({
  children,
  type = 'button',
  onClick,
  variante = 'primario',
  href,
  to,
  className = '',
  ...props
}) {
  const classes = `button button--${variante} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
