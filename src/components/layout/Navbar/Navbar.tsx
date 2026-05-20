import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <div className={styles.identity}>
          <span className={styles.name}>Madeline Burton</span>
          <span className={styles.subtitle}>
            Scholar-practitioner · Learning systems designer · Artist
          </span>
        </div>
      </div>
    </header>
  )
}
