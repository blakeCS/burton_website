import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <p className={styles.eyebrow}>Contact</p>
      <h2 className={styles.heading}>
        I'm interested in collaborations that take teaching seriously.
      </h2>
      <p className={styles.description}>
        Curriculum design, research-practice partnerships, professional learning, AI and
        cognition, computational thinking, and human-centered learning systems.
      </p>
      <a className={styles.cta} href="mailto:madeline@madelineburton.net">
        Get in touch →
      </a>
      <p className={styles.legal}>© {new Date().getFullYear()} Madeline Burton</p>
    </footer>
  )
}
