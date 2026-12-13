import { Link } from 'react-router-dom'
import './Button.css'

function Button({ variant = 'primary', to, onClick, type = 'button', className = '', children }) {
  const classes = `btn btn-${variant} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button
