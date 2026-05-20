import styles from './Button.module.css'

interface ButtonProps {
  href: string
  variant?: 'primary' | 'secondary'
  children: React.ReactNode
}

export default function Button({ href, variant = 'primary', children }: ButtonProps) {
  return (
    <a
      href={href}
      className={`${styles.button} ${variant === 'secondary' ? styles.secondary : ''}`}
    >
      {children}
    </a>
  )
}
