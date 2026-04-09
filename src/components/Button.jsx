import styles from './Button.module.css'

export default function Button({
  children,
  variant = 'primary',
  full = false,
  href,
  onClick,
  type = 'button',
  className = '',
}) {
  const handleRipple = (e) => {
    const btn = e.currentTarget
    const rect = btn.getBoundingClientRect()
    const ripple = document.createElement('span')
    ripple.className = 'ripple'
    ripple.style.left = e.clientX - rect.left + 'px'
    ripple.style.top  = e.clientY - rect.top  + 'px'
    btn.appendChild(ripple)
    setTimeout(() => ripple.remove(), 700)
    onClick && onClick(e)
  }

  const cls = [
    styles.btn,
    variant === 'primary' ? styles.primary : styles.ghost,
    full ? styles.full : '',
    className,
  ].filter(Boolean).join(' ')

  if (href) {
    return (
      <a href={href} className={cls} onClick={handleRipple}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={cls} onClick={handleRipple}>
      {children}
    </button>
  )
}
