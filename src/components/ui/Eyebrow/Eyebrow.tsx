import styles from './Eyebrow.module.css'

interface EyebrowProps {
  children: React.ReactNode
  onDark?: boolean
}

export default function Eyebrow({ children, onDark = false }: EyebrowProps) {
  return (
    <p className={`${styles.eyebrow} ${onDark ? styles.onDark : ''}`}>
      {children}
    </p>
  )
}
