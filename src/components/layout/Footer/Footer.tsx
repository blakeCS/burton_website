import Button from '../../ui/Button/Button'
import Eyebrow from '../../ui/Eyebrow/Eyebrow'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.inner}>
        <Eyebrow>Contact</Eyebrow>
        <h2 className={styles.heading}>
          I'm interested in collaborations that take teaching seriously.
        </h2>
        <p className={styles.description}>
          Curriculum design, research-practice partnerships, professional learning, AI and
          cognition, computational thinking, and human-centered learning systems.
        </p>
        <div className={styles.cta}>
          <Button href="mailto:madeline@madelineburton.net">Get in touch</Button>
        </div>
        <p className={styles.legal}>
          © {new Date().getFullYear()} Madeline Burton
        </p>
      </div>
    </footer>
  )
}
